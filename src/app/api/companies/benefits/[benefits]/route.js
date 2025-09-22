// // /src/pages/api/companies/benefit/[benefit].js
// import clientPromise from "@/app/lib/mongodb";

// export default async function handler(req, res) {
//   if (req.method !== "GET") {
//     return res.status(405).json({ error: "Method Not Allowed" });
//   }

//   try {
//     const client = await clientPromise;
//     const db = client.db("yourDBName");
//     const collection = db.collection("companies");

//     const { benefit } = req.query;

//     if (!benefit) {
//       return res.status(400).json({ error: "Benefit parameter is required" });
//     }

//     // Case-insensitive substring match inside benefits array
//     const query = {
//       benefits: { $regex: benefit, $options: "i" },
//     };

//     const companies = await collection.find(query).toArray();

//     res.status(200).json({ count: companies.length, companies });
//   } catch (error) {
//     console.error("Error fetching companies by benefit:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// }


// app/api/companies/benefit/[benefit]/route.js
import clientPromise from "../../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const client = await clientPromise;
  const db = client.db("NextjsAPl");
  const companies = db.collection("companies");

  const benefit = params.benefit;
  const result = await companies
    .find({ benefits: { $regex: benefit, $options: "i" } })
    .toArray();

  return NextResponse.json(result);
}