// // app/api/companies/top-paid/route.js
// import clientPromise from '../../../lib/mongodb';
// import { NextResponse } from 'next/server';

// export async function GET(request) {
//   try {
//     const url = new URL(request.url);
//     const limit = Math.min(parseInt(url.searchParams.get('limit') || '5', 10), 50);

//     const client = await clientPromise;
//     const db = client.db('WorkBook');
//     const coll = db.collection('companies');

//     const items = await coll
//       .find({})
//       .sort({ "salaryBand.base": -1 }) // sort descending by base salary
//       .limit(limit)
//       .toArray();

//     return NextResponse.json({ count: items.length, items }, { status: 200 });
//   } catch (err) {
//     console.error('GET /api/companies/top-paid error:', err);
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }


// app/api/companies/top-paid/route.js
import clientPromise from "../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req) {
  const client = await clientPromise;
  const db = client.db("Workbook");
  const companies = db.collection("companies");

  const { searchParams } = new URL(req.url);
  let limit = parseInt(searchParams.get("limit")) || 5;
  if (limit > 50) limit = 50;

  const result = await companies
    .find({})
    .sort({ "salaryBand.base": -1 })
    .limit(limit)
    .toArray();

  return NextResponse.json(result);
}