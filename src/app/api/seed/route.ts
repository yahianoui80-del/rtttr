import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import User from "@/models/User";
import Category from "@/models/Category";
import { sampleProducts, sampleCategories } from "@/data/sample-data";

export async function POST() {
  try {
    await dbConnect();

    await Product.deleteMany({});
    await User.deleteMany({});
    await Category.deleteMany({});

    await Category.insertMany(sampleCategories);

    await Product.insertMany(sampleProducts);

    const hashedPassword = await bcrypt.hash("admin123", 12);
    await User.create({
      name: "Admin User",
      email: "admin@luxe.com",
      password: hashedPassword,
      role: "admin",
    });

    await User.create({
      name: "John Doe",
      email: "john@example.com",
      password: await bcrypt.hash("user123", 12),
      role: "user",
    });

    return NextResponse.json({ message: "Database seeded successfully" });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: "Failed to seed database" }, { status: 500 });
  }
}
