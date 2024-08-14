import {
  Create,
  Dashboard,
  Settings,
  Star,
  Tutorial,
} from "@/components/icons";

import {
  AdobeStock,
  Dreamstime,
  Freepik,
  Shutterstock,
  Vecteezy,
} from "@/components/icons";
import { Generator } from "@/types";
import { MessageCircle } from "lucide-react";

export const sidebarItems = [
  {
    title: "Dashboard",
    icon: Dashboard,
    href: "/app",
  },
  {
    title: "Create CSV",
    icon: Create,
    href: "/app/create",
  },
  {
    title: "Feedbacks",
    icon: MessageCircle,
    href: "/app/feedbacks",
  },
  {
    title: "Tutorials",
    icon: Tutorial,
    href: "/app/tutorials",
    badge: "How to use",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/app/settings",
  },
];

export const generators: Generator[] = [
  {
    id: 1,
    title: "AdobeStock",
    color: "#FD4949",
    icon: AdobeStock,
    csvRequirements: {
      structure: ["Filename", "Title", "Keywords", "Category"],
      generate: ["Title", "Keywords", "Category"],
      delimiter: ",",
    },
    categories: [
      { id: 1, name: "Animals" },
      { id: 2, name: "Buildings and Architecture" },
      { id: 3, name: "Business" },
      { id: 4, name: "Drinks" },
      { id: 5, name: "The Environment" },
      { id: 6, name: "States of Mind" },
      { id: 7, name: "Food" },
      { id: 8, name: "Graphic Resources" },
      { id: 9, name: "Hobbies and Leisure" },
      { id: 10, name: "Industry" },
      { id: 11, name: "Landscape" },
      { id: 12, name: "Lifestyle" },
      { id: 13, name: "People" },
      { id: 14, name: "Plants and Flowers" },
      { id: 15, name: "Culture and Religion" },
      { id: 16, name: "Science" },
      { id: 17, name: "Social Issues" },
      { id: 18, name: "Sports" },
      { id: 19, name: "Technology" },
      { id: 20, name: "Transport" },
      { id: 21, name: "Travel" },
    ],
  },
  {
    id: 2,
    title: "Shutterstock",
    color: "#FDB549",
    icon: Shutterstock,
    csvRequirements: {
      structure: ["Filename", "Description", "Keywords", "Categories"],
      generate: ["Description", "Keywords", "Categories"],
      delimiter: ",",
    },
    categories: [
      { id: 1, name: "Abstract" },
      { id: 2, name: "Animals/Wildlife" },
      { id: 3, name: "Arts" },
      { id: 4, name: "Backgrounds/Textures" },
      { id: 5, name: "Beauty/Fashion" },
      { id: 6, name: "Buildings/Landmarks" },
      { id: 7, name: "Business/Finance" },
      { id: 8, name: "Celebrities" },
      { id: 9, name: "Education" },
      { id: 10, name: "Food and Drink" },
      { id: 11, name: "Healthcare/Medical" },
      { id: 12, name: "Holidays" },
      { id: 13, name: "Industrial" },
      { id: 14, name: "Interiors" },
      { id: 15, name: "Miscellaneous" },
      { id: 16, name: "Nature" },
      { id: 17, name: "Objects" },
      { id: 18, name: "Parks/Outdoor" },
      { id: 19, name: "People" },
      { id: 20, name: "Religion" },
      { id: 21, name: "Science" },
      { id: 22, name: "Signs/Symbols" },
      { id: 23, name: "Sports/Recreation" },
      { id: 24, name: "Technology" },
      { id: 25, name: "Transportation" },
      { id: 26, name: "Vintage" },
    ],
  },
  {
    id: 3,
    title: "Freepik",
    color: "#83FD49",
    icon: Freepik,
    csvRequirements: {
      structure: ["File name", "Title", "Keywords", "Prompt", "Model"],
      generate: ["Title", "Keywords"],
      delimiter: ";",
    },
  },
  {
    id: 4,
    title: "Vecteezy",
    color: "#49fddd",
    icon: Vecteezy,
    csvRequirements: {
      structure: ["Filename", "Title", "Description", "Keywords"],
      generate: ["Title", "Description", "Keywords"],
      delimiter: ",",
    },
  },
  {
    id: 5,
    title: "123rf",
    color: "#6D49FD",
    icon: Freepik,
    csvRequirements: {
      structure: ["Filename", "Title", "Description", "Keywords"],
      generate: ["Title", "Description", "Keywords"],
      delimiter: ",",
    },
  },
  {
    id: 6,
    title: "Dreamstime",
    color: "#FD49C0",
    icon: Dreamstime,
    csvRequirements: {
      structure: [
        "Filename",
        "Image Name",
        "Description",
        "Category 1",
        "Category 2",
        "Category 3",
        "Keywords",
      ],
      generate: ["Image Name", "Description", "keywords"],
      delimiter: ",",
    },
  },
];

export const allowedFileTypes = [
  {
    id: 1,
    title: "JPG",
    type: "image/jpeg",
    color: "#00d8d6",
  },
  {
    id: 2,
    title: "PNG",
    type: "image/png",
    color: "#7d5fff",
  },
  {
    id: 3,
    title: "SVG",
    type: "image/svg+xml",
    color: "#fd9644",
  },
  {
    id: 4,
    title: "EPS",
    type: "application/postscript",
    color: "#f7b731",
  },
];
