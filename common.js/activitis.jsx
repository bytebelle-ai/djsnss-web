// src/data/common.js

import { Heart, Leaf, BookOpen } from "lucide-react";
import GrainAThon from "../../assets/Events/grainathon25/grainathon4.jpg";
import NSSCamp from "../../assets/Events/NSSCamp.jpg";
import BDD from "../../assets/Events/bdd25/bdd2.jpg";
import ACD from "../../assets/Events/AnnualCharity25.png";

export const activitiesData = [
  {
    image: GrainAThon,
    title: "Grain-A-Thon",
    description:
      "Collected and donated grains of more than 1000kgs for the underprivileged.",
    link: "/eventdetails/grain-a-thon",
    icon: BookOpen,
    iconColor: "text-yellow-500",
    direction: "left",
  },
  {
    image: BDD,
    title: "Blood Donation Drive",
    description: "Successful collection of 650+ blood bags for the needy.",
    link: "/eventdetails/blood-donation-drive",
    icon: Heart,
    iconColor: "text-red-500",
    direction: "right",
  },
  {
    image: NSSCamp,
    title: "NSS Camp",
    description: "A camp to remember for the volunteers to learn and grow.",
    link: "/eventdetails/nss-camp",
    icon: Leaf,
    iconColor: "text-green-500",
    direction: "left",
  },
  {
    image: ACD,
    title: "Annual Charity Drive",
    description:
      "A drive to collect clothes, books, and toys for the underprivileged.",
    link: "/eventdetails/annual-charity-drive",
    icon: Leaf,
    iconColor: "text-green-500",
    direction: "right",
  },
];
