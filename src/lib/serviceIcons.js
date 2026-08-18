import {
  Container,
  FileCheck2,
  Plane,
  Ship,
  TrainFront,
  Truck,
} from "lucide-react";

export const serviceIcons = {
  FileCheck2,
  Container,
  Truck,
  Ship,
  Plane,
  TrainFront,
};

export const getServiceIcon = (
  iconName
) => {
  return (
    serviceIcons[iconName] ||
    Container
  );
};