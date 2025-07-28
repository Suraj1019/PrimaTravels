import { Tabs, TabList, TabPanels, Tab, TabPanel } from "@chakra-ui/react";

// eslint-disable-next-line react/prop-types
const Tabz = ({ tabs = [] }) => {
  return (
    <Tabs defaultIndex={0}>
      <TabList>
        {tabs.map(({ value, label }) => (
          <Tab key={value}>{label}</Tab>
        ))}
      </TabList>
      <TabPanels>
        {tabs.map(({ value, content }) => (
          <TabPanel key={value}>{content}</TabPanel>
        ))}
      </TabPanels>
    </Tabs>
  );
};

export default Tabz;
