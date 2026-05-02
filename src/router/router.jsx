import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "../common/layouts/dashboard-layout";
import { ZustandExample } from "../app/zustand-example/zustand-example";
import { RickAndMorty } from "../app/rick-and-morty/rick-and-morty";
import { Character } from "../app/rick-and-morty/character";
import { AboutMe } from "../app/about-me/about-me";
import { PokeApi } from "../app/poke-api/poke-api";
import { TodoApp } from "../app/todo/todo";
import { Home } from "../app/home/home";

export const Router = createBrowserRouter([
{
  path: "/",
 Component: DashboardLayout,
 children: [
  {
    index: true,
    Component: Home,
  },
  {
    path: "about-me",
    Component: AboutMe,
  },
   {
    path: "todo",
    Component: TodoApp,
  },
  {
    path: "zustand-example",
    Component: ZustandExample,
  },
  {
    path: "rick-and-morty",
    Component: RickAndMorty,
  },
  {
    path: "rick-and-morty/character/:characterId",
    Component: Character,
  },
  {
    path: "poke-api",
    Component: PokeApi,
  },
 ]
},
]);