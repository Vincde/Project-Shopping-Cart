import { it, describe, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import routes from "../src/routes";
import { createMemoryRouter, RouterProvider } from "react-router";


    const mockFetch = vi.hoisted(() => ({
        useItemsFetching: vi.fn(),
    }))

    vi.mock('./../src/components/useItemsFetching', () => ({
        useItemsFetching: mockFetch.useItemsFetching,
    }));

    const randomizeMock = vi.hoisted(() => ({
        randomizeHomeArray: vi.fn(),
    }));

    vi.mock("./../src/components/randomizeHomeArray", () => ({
        randomizeHomeArray: randomizeMock.randomizeHomeArray,
    }));


    describe("Popup Component", () => {

        randomizeMock.randomizeHomeArray.mockReturnValue(
            [{
                id: 1,
                title: "hello",
                description: "aaa",
                image: "#",
                price: "3.15",
                rating: { rate: 4.5 },
            }]
        );

        it("Click add to cart -> Popup component shows up on screen -> click cancel button", async () => {
            const router = createMemoryRouter(routes, {initialEntries:["/home"]});

            mockFetch.useItemsFetching.mockReturnValue({
                items: [{id: 1,
                    title: "hello", 
                    description: "aaa", 
                    image: "#", 
                    price: "3.15", 
                    rating: {rate: 4.5}}],
            error: false,
            loading: false,
            });

            render(<RouterProvider router={router}></RouterProvider>);
            const usr = userEvent.setup();

            await usr.click(screen.getByRole("button", {name: /Add to Cart/i}));

            expect(screen.getByText("Il prodotto è stato aggiunto al carrello!")).toBeInTheDocument();

            await usr.click(screen.getByRole("button", {name: /X/i}));
            expect(screen.queryByText("Il prodotto è stato aggiunto al carrello!")).not.toBeInTheDocument();

        });


        it("Go in shop -> Click element -> click on 'add to cart' button -> Popup component shows up", async () => {
            const router = createMemoryRouter(routes, {initialEntries:["/home"]});

            mockFetch.useItemsFetching.mockReturnValue({
                items: [{id: 1,
                    title: "hello", 
                    description: "aaa", 
                    image: "#", 
                    price: "3.15", 
                    rating: {rate: 4.5}}],
            error: false,
            loading: false,
            });

            render(<RouterProvider router={router}></RouterProvider>);
            const usr = userEvent.setup();

            await usr.click(screen.getByAltText("shop"));
            await usr.click(screen.getByAltText(/Image n. 1/i));
            await usr.click(screen.getByRole("button", {name: /Add to cart/i}));
            expect(screen.getByText("Il prodotto è stato aggiunto al carrello!")).toBeInTheDocument();

            await usr.click(screen.getByRole("button", {name: /X/i}));
            expect(screen.queryByText("Il prodotto è stato aggiunto al carrello!")).not.toBeInTheDocument();

        });
    });


