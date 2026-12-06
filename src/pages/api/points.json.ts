import { getSupabase
} from "../../lib/supabase";

import { normalizePointClassification } from "../../utils/pointClassification";

export async function GET() {
  const supabase = getSupabase();

  const { data
  } = await supabase
    .from("points")
    .select("*");

  return new Response(JSON.stringify(data?.map(normalizePointClassification) ?? null),
  {
    headers: {
      "Content-Type": "application/json",
    },
  });
}