// // app/api/companies/count/route.js
// import clientPromise from '../../../lib/mongodb';
// import { NextResponse } from 'next/server';

// export async function GET(request) {
//   try {
//     const url = new URL(request.url);
//     const name = url.searchParams.get('name');
//     const location = url.searchParams.get('location');
//     const skill = url.searchParams.get('skill');

//     const client = await clientPromise;
//     const db = client.db('WorkBook');
//     const coll = db.collection('companies');

//     const filter = {};
//     if (name) filter.name = { $regex: new RegExp(name, 'i') };
//     if (location) filter.location = { $regex: new RegExp(location, 'i') };
//     if (skill) filter['hiringCriteria.skills'] = { $in: [skill] };

//     const total = await coll.countDocuments(filter);

//     return NextResponse.json({ total }, { status: 200 });
//   } catch (err) {
//     console.error('GET /api/companies/count error:', err);
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }


// app/api/companies/count/route.js
import clientPromise from "../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req) {
  const client = await clientPromise;
  const db = client.db("NextjsAPI");
  const companies = db.collection("companies");

  const { searchParams } = new URL(req.url);
  const name = searchParams.get("name");
  const location = searchParams.get("location");
  const skill = searchParams.get("skill");

  const filter = {};
  if (name) filter.name = new RegExp(`^${name}$`, "i");
  if (location) filter.location = new RegExp(`^${location}$`, "i");
  if (skill) filter["hiringCriteria.skills"] = { $regex: skill, $options: "i" };

  const total = await companies.countDocuments(filter);

  return NextResponse.json({ total });
}