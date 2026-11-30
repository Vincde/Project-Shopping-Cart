import { describe, it, expect, vi } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import { render, screen } from "@testing-library/react";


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
        


    describe("useItemsFetching", () => {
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
        

    const router = createMemoryRouter(routes, {initialEntries:["/home"]});
  

    it("returns items, no error, loading false -> page correctly renders", () => {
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

        
        expect(screen.getByText(/See our discounts!/)).toBeInTheDocument();
        
    })


    it("returns null, error set, loading false -> error page renders", () => {
        mockFetch.useItemsFetching.mockReturnValue({
            items: null,
            error: true,
            loading: false,
        })
        

        render(<RouterProvider router={router}></RouterProvider>);

        expect(screen.getByText(/A network error was encountered/i)).toBeInTheDocument();
        

    })
})