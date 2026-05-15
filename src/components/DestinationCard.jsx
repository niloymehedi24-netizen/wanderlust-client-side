import { Button } from "@heroui/react";
import Image from "next/image";
import React from "react";
import { LuMapPin } from "react-icons/lu";
import { SlCalender } from "react-icons/sl";
import { HiOutlineExternalLink } from "react-icons/hi";
import Link from "next/link";

const DestinationCard = ({ destination }) => {
  const { _id, destinationName, country, price, imageUrl, duration } =
    destination;
  return (
    <div className="border p-5">
      <Image src={imageUrl} alt={destinationName} width={400} height={400} />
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
        </div>
      </div>
      <div>
        <Link href={`/destinations/${_id}`}>
          <Button variant="ghost" className="mt-1 text-cyan-500">
            <HiOutlineExternalLink></HiOutlineExternalLink>
            Book Now
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default DestinationCard;
