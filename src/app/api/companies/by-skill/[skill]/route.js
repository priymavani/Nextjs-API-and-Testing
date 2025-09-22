// // app/api/companies/by-skill/[skill]/route.js
// import clientPromise from '../../../../lib/mongodb';
// import { NextResponse } from 'next/server';

// export async function GET(request, { params }) {
//   try {
//     const { skill } = params; // dynamic route param
//     if (!skill) {
//       return NextResponse.json({ error: 'Skill is required' }, { status: 400 });
//     }

//     const client = await clientPromise;
//     const db = client.db('WorkBook');
//     const coll = db.collection('companies');

//     // Case-insensitive match for skill inside the array
//     const items = await coll
//       .find({ "hiringCriteria.skills": { $regex: new RegExp(`^${skill}$`, 'i') } })
//       .toArray();

//     return NextResponse.json({ count: items.length, items }, { status: 200 });
//   } catch (err) {
//     console.error('GET /api/companies/by-skill/:skill error:', err);
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }


// app/api/companies/by-skill/[skill]/route.js
import clientPromise from "../../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const client = await clientPromise;
  const db = client.db("NextjsAPI");
  const companies = db.collection("companies");

  const skill = params.skill;
  const result = await companies
    .find({ "hiringCriteria.skills": { $regex: skill, $options: "i" } })
    .toArray();

  return NextResponse.json(result);
}