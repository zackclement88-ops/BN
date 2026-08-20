import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { lookupAccount } from "./social.server";

export const findAccount = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z
      .object({
        platform: z.enum(["tiktok", "instagram"]),
        handle: z.string().min(1).max(40),
      })
      .parse(data),
  )
  .handler(async ({ data }) => lookupAccount(data.platform, data.handle));