import { it, describe, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import Home from "../src/components/home/Home";


    const handleClick = vi.fn();
    const routes = [
        {
            path: "/home",
            element: <Home items={
                [{id: 1,
                title: "hello", 
                description: "aaa", 
                image: "#", 
                price: "3.15", 
                rating: {rate: 4.5}}]} 
                handleAddItemToCart={handleClick}
                ></Home>,
        }
    ];

    const randomizeMock = vi.hoisted(() => ({
        randomizeHomeArray: vi.fn(),
    }));

    vi.mock("./../src/components/randomizeHomeArray", () => ({
        randomizeHomeArray: randomizeMock.randomizeHomeArray,
    }));


    describe("Home Page", () => {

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

    it("Click the 'Add to cart' button -> call the setCart function", async () => {

        const usr = userEvent.setup();

        render(<RouterProvider router={router}></RouterProvider>);
        
        const bttn = screen.getByRole("button", {name: /Add to cart/i});

        await usr.click(bttn);

        expect(handleClick).toHaveBeenCalledTimes(1);
    });


}); 

