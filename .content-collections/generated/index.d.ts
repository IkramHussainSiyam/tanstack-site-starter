import configuration from "../../content-collections.ts";
import { GetTypeByName } from "@content-collections/core";

export type HomePage = GetTypeByName<typeof configuration, "home-page">;
export declare const homePage: HomePage;

export type Blog = GetTypeByName<typeof configuration, "blogs">;
export declare const allBlogs: Array<Blog>;

export {};
