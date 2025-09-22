// // app/api/companies/by-location/[location]/route.js
// import clientPromise from '../../../../lib/mongodb';
// import { NextResponse } from 'next/server';

// export async function GET(request, { params }) {
//   try {
//     const { location } = params;
//     if (!location) {
//       return NextResponse.json({ error: 'Location is required' }, { status: 400 });
//     }

//     const client = await clientPromise;
//     const db = client.db('WorkBook');
//     const coll = db.collection('companies');

//     // Case-insensitive regex match
//     const items = await coll
//       .find({ location: { $regex: new RegExp(`^${location}$`, 'i') } })
//       .toArray();

//     return NextResponse.json({ count: items.length, items }, { status: 200 });
//   } catch (err) {
//     console.error('GET /api/companies/by-location/:location error:', err);
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }


// app/api/companies/by-location/[location]/route.js
import clientPromise from "../../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const client = await clientPromise;
  const db = client.db("NextjsAPl");
  const companies = db.collection("companies");

  const location = params.location;
  const result = await companies
    .find({ location: { $regex: location, $options: "i" } })
    .toArray();

  return NextResponse.json(result);
}