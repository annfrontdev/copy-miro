import { createBrowserRouter, redirect } from "react-router-dom";
import { App } from "./app.tsx";
import { ROUTES } from "@/shared/model/routes.ts";
import { Providers } from "./providers.tsx";

export const router = createBrowserRouter([
  {
     element: (
      <Providers>
        <App />
      </Providers>
    ),
    children: [
      {
        path: ROUTES.BOARDS,
        lazy: () => import("@/features/boards-list/boards-list.page.tsx"),
      },
      {
        path: ROUTES.BOARD,
        lazy: () => import("@/features/board/board.page.tsx"),
      },
      {
        path: ROUTES.HOME,
        loader: () => redirect(ROUTES.BOARDS),
      },
    ],
  },
]);
