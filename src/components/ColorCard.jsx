import React from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { CheckCheck } from "lucide-react";
import { cn } from "@/lib/utils";

function ColorCard({ title, description, icon, css, content }) {
  return (
    <Card
      className={cn(
        "w-full h-full group hover:scale-105 transition-all duration-300 cursor-pointer shadow-2xl bg-gray-100 border-0 hover:border",
        css
      )}
    >
      <CardHeader className="flex justify-start gap-2 h-full items-center">
        {icon && <span className="w-12 h-12">{icon}</span>}
        <h2 className="text-xl font-semibold text-gray-900 text-start capitalize">
          {title}
        </h2>
      </CardHeader>
      <CardContent>
        {description && (
          <p className="text-gray-600 pb-2 pl-4">{description}</p>
        )}
        <ul className="px-2 pl-4">
          {content?.map((point, index) => (
            <li className="flex gap-1 items-start" key={index}>
              <CheckCheck className="w-4 text-green-600" />
              <span className="flex-1">{point}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default ColorCard;
