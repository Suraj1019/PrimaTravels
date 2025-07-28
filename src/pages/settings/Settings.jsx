import { Stack, SimpleGrid } from "@chakra-ui/react";
import { SettingsCard } from "../../components/SettingsCard";
import BreadCrumbMaker from "../../components/BreadCrumbMaker";

const Settings = () => {
  const cards = [
    {
      title: "Roles",
      pages: [
        {
          label: "Create Role",
          path: "/settings/roles/create",
        },
        {
          label: "Manage Roles",
          path: "/settings/roles/manage",
        },
      ],
    },
    {
      title: "Users",
      pages: [
        {
          label: "Add New Admin",
          path: "/settings/user/create",
        },
        {
          label: "Manage Admins",
          path: "/settings/user/manage",
        },
      ],
    },
  ];

  return (
    <Stack p={6}>
      <BreadCrumbMaker
        items={[
          { link: "", title: "Settings" },
          { link: "/settings", title: "Manage", on: true },
        ]}
      />
      <SimpleGrid columns={[1, 2, 2, 4]} gap={4}>
        {cards.map(({ title, pages }, index) => (
          <SettingsCard key={title + index} title={title} pages={pages} />
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default Settings;
