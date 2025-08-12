import { HttpResponse } from "msw";
import { type ApiSchemas } from "../../schema";
import { http } from "../http";

const boards: ApiSchemas["Board"][] = [
  {
    id: "board-1",
    name: "Board 1",
    createdAt: "2022-01-01T00:00:00.000Z",
    updatedAt: "2022-01-01T00:00:00.000Z",
    lastOpenedAt: "2022-01-01T00:00:00.000Z",
    isFavorite: false,
  },
  {
    id: "board-2",
    name: "Board 2",
    createdAt: "2022-02-02T00:00:00.000Z",
    updatedAt: "2022-02-02T00:00:00.000Z",
    lastOpenedAt: "2022-02-02T00:00:00.000Z",
    isFavorite: true,
  },
];

export const handlers = [
  http.get("/boards", () => {
    return HttpResponse.json({
      list: boards,
      total: boards.length,
      totalPages: 1,
    });
  }),
  http.post("/boards", async (ctx) => {
    const data = await ctx.request.json();
    const now = new Date().toISOString();

    const board: ApiSchemas["Board"] = {
      id: crypto.randomUUID(),
      name: data.name,
      createdAt: now,
      updatedAt: now,
      lastOpenedAt: now,
      isFavorite: false,
    };

    boards.push(board);
    return HttpResponse.json(board, { status: 201 });
  }),
];
