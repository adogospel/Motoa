import { cn } from "@/lib/utils";

const Container = ({
  as: Tag = "div",
  children,
  className = "",
  ...props
}) => {
  return (
    <Tag
      className={cn(
        "mtts-container",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Container;