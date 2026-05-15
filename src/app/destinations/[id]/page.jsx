import Image from "next/image";
import React from "react";
import { LuMapPin } from "react-icons/lu";
import { SlCalender } from "react-icons/sl";
import { HiOutlineExternalLink } from "react-icons/hi";
import { FaEdit } from "react-icons/fa";
import { Button } from "@heroui/react";
import { EditModal } from "@/components/EditModal";
import { DeleteAlert } from "@/components/DeleteAlert";

const DestinationDetailsPage = async ({ params }) => {
  const { id } = await params;
  const res = await fetch(`http://localhost:4000/destinations/${id}`);
  const destination = await res.json();
  const { destinationName, country, price, imageUrl, duration, description } =
    destination;

  return (
    <div className="max-w-7xl mx-auto p-5">
      <div className="flex items-center gap-2 justify-end">
        <EditModal destination={destination}></EditModal>
        <DeleteAlert destination={destination}></DeleteAlert>
      </div>
      <Image
        src={imageUrl}
        alt={destinationName}
        width={500}
        height={800}
        className="w-full h-100 object-cover"
      />
      <div>
        <div className="flex items-center gap-2">
          <LuMapPin>
            <span>{country}</span>
          </LuMapPin>
        </div>
        <div>
          <div className="flex justify-between">
            <div>
              <h2 className="text-xl font-bold">{destinationName}</h2>
              <div className="flex items-center gap-2">
                <SlCalender></SlCalender>{" "}
                <p className="text-gray-600">{duration}</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">${price}</h3>
              </div>
            </div>
          </div>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetailsPage;
