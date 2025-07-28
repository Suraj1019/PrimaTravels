import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react";
import PropTypes from "prop-types";

const BreadCrumbMaker = ({ items }) => {
  return (
    // <Breadcrumb fontSize="xl" color="gray.600" fontWeight={"bold"} mb={4}>
    <Breadcrumb fontSize="xl" color="#333B69" fontWeight={"bold"} mb={4}>
      {items.map((item, index) => {
        return (
          <BreadcrumbItem key={item.link + index} isCurrentPage={item.on}>
            <BreadcrumbLink href={item.link} color={item.on && "#396AFF"}>
              {item.title}
            </BreadcrumbLink>
          </BreadcrumbItem>
        );
      })}
    </Breadcrumb>
  );
};
BreadCrumbMaker.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      link: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      on: PropTypes.bool,
    })
  ).isRequired,
};

export default BreadCrumbMaker;
