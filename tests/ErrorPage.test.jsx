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


    describe("ErrorPage", () => {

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
    
    it("renders error page",async () => {
        const router = createMemoryRouter(routes, {initialEntries:["/home/skdfhjweiuwh"]});

        mockFetch.useItemsFetching.mockReturnValue({
            items: [{id: 1,
                title: "hello", 
                description: "aaa", 
                image: "#", 
                price: "3.15", 
                rating: {rate: 4.5}}],
        error: false,
        loading: false,
        })

        render(<RouterProvider router={router}></RouterProvider>);

        expect(screen.getByText(/Oh! there seems to be a problem here!/i)).toBeInTheDocument();
        expect(screen.getByText(/We are automatically redirecting you to the home page in 3s.../i)).toBeInTheDocument();
        expect(screen.getByText(/Or you can click here!/i)).toBeInTheDocument();

    });


    it("Click the link to go back -> sends user to home page", async () => {
        const router = createMemoryRouter(routes, {initialEntries:["/home/sdlfjsiwehr"]});

        mockFetch.useItemsFetching.mockReturnValue({
            items: [{id: 1,
                title: "hello", 
                description: "aaa", 
                image: "#", 
                price: "3.15", 
                rating: {rate: 4.5}}],
        error: false,
        loading: false,
        })

        const usr = userEvent.setup();

        render(<RouterProvider router={router}></RouterProvider>);
        
        const bttn = screen.getByText(/Or you can click here!/i);

        await usr.click(bttn);

        expect(screen.getByText("Hello, welcome to our shop!")).toBeInTheDocument();
        expect(bttn).not.toBeInTheDocument();
    });
}); 

