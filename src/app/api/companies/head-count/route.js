// // /src/pages/api/companies/headcount-range.js
// import clientPromise from "@/app/lib/mongodb";

// export default async function handler(req, res) {
//   if (req.method !== "GET") {
//     return res.status(405).json({ error: "Method Not Allowed" });
//   }

//   try {
//     const client = await clientPromise;
//     const db = client.db("yourDBName");
//     const collection = db.collection("companies");

//     // Extract query params
//     const min = parseInt(req.query.min) || 0;
//     const max = req.query.max ? parseInt(req.query.max) : null;

//     // Build query
//     const query = max
//       ? { headcount: { $gte: min, $lte: max } }
//       : { headcount: { $gte: min } };

//     // Fetch results
//     const companies = await collection.find(query).toArray();

//     res.status(200).json({ count: companies.length, companies });
//   } catch (error) {
//     console.error("Error fetching headcount range:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// }


// app/api/companies/headcount-range/route.js
import clientPromise from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req) {
  const client = await clientPromise;
  const db = client.db("NextjsAPI");
  const companies = db.collection("companies");

  const { searchParams } = new URL(req.url);
  const min = parseInt(searchParams.get("min")) || 0;
  const max = searchParams.get("max") ? parseInt(searchParams.get("max")) : null;

  if (isNaN(min) || (max && isNaN(max))) {
    return NextResponse.json(
      { error: "Invalid min/max value" },
      { status: 400 }
    );
  }

  const filter = { headcount: { $gte: min } };
  if (max) filter.headcount.$lte = max;

  const result = await companies.find(filter).toArray();
  return NextResponse.json(result);
}