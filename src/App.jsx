import React from "react";
import { Bookmark } from "lucide-react";
import Card from "./components/card";
import User from "./components/user";

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://static.dezeen.com/uploads/2025/05/sq-google-g-logo-update_dezeen_2364_col_0.jpg",
      companyName: "Google",
      datePosted: "10 days ago",
      post: "Software Engineer",
      tag1: "Full-time",
      tag2: "Junior Level",
      pay: "$60/Hour",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn1TRltqzNicebAOcK_8t53eWwbFC-eQPUsw&s",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "Frontend Developer",
      tag1: "Part-time",
      tag2: "Mid Level",
      pay: "$70/Hour",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
      companyName: "Amazon",
      datePosted: "5 days ago",
      post: "Cloud Support Engineer",
      tag1: "Full-time",
      tag2: "Junior Level",
      pay: "$55/Hour",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
      companyName: "Meta",
      datePosted: "1 week ago",
      post: "React Developer",
      tag1: "Full-time",
      tag2: "Entry Level",
      pay: "$65/Hour",
      location: "Remote",
    },
    {
      brandLogo:
        "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
      companyName: "Netflix",
      datePosted: "2 weeks ago",
      post: "Backend Engineer",
      tag1: "Part-time",
      tag2: "Senior Level",
      pay: "$90/Hour",
      location: "Remote",
    },
    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/previews/027/127/473/non_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Data Analyst",
      tag1: "Full-time",
      tag2: "Junior Level",
      pay: "$50/Hour",
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://1000logos.net/wp-content/uploads/2018/02/Logo-Tesla.jpg",
      companyName: "Tesla",
      datePosted: "3 weeks ago",
      post: "AI Intern",
      tag1: "Part-time",
      tag2: "Internship",
      pay: "$40/Hour",
      location: "Remote",
    },
    {
      brandLogo:
        "https://img.freepik.com/premium-photo/3d-render-uber-logo-glossy-translucent-black-floating-sleek-45-degree-angle-neon-white-out_1020495-781520.jpg?semt=ais_hybrid&w=740&q=80",
      companyName: "Uber",
      datePosted: "6 days ago",
      post: "Mobile App Developer",
      tag1: "Full-time",
      tag2: "Mid Level",
      pay: "$60/Hour",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQaXkdtkvlTpDiPo0uHyuaaUN_u9XbZ_CbJg&s",
      companyName: "Airbnb",
      datePosted: "2 weeks ago",
      post: "Product Designer",
      tag1: "Full-time",
      tag2: "Senior Level",
      pay: "$85/Hour",
      location: "Remote",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem) {
        return (
          <Card
            company={elem.companyName}
            brandLogo={elem.brandLogo}
            datePosted={elem.datePosted}
            location={elem.location}
            post={elem.post}
            tag1={elem.tag1}
            tag2={elem.tag2}
          />
        );
      })}
    </div>
  );
};

export default App;
