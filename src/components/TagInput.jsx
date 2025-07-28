import { Flex, Input, Tag, TagLabel, TagCloseButton } from "@chakra-ui/react";
import { toast } from "react-hot-toast";

const TagInput = ({ value = new Set(), onChange, ...rest }) => {
  const removeTag = (tag) => {
    const set = new Set(value);

    set.delete(tag);

    onChange(set);
  };

  const onEnter = (event) => {
    if (event.key === "Backspace" && !event.target.value) {
      removeTag(Array.from(value).pop());
    }

    if (event.key !== "Enter") return;

    if (!event.target.value) return;

    const tag = event.target.value;

    const set = new Set(value);

    if (set.has(tag)) {
      toast.error("Tag already exist");
    }

    set.add(+tag);

    onChange(set);

    event.target.value = "";
  };

  return (
    <Flex
      w={"100%"}
      gap={2}
      flexWrap={"wrap"}
      p={4}
      border={"1px solid rgb(190, 195, 224, 0.4)"}
      borderRadius={6}
      minH={100}
      alignItems={"flex-start"}
    >
      {Array.from(value).map((tag, index) => (
        <Tag
          size={"md"}
          borderRadius="full"
          variant="solid"
          bg={"brand.accent"}
          key={index}
          p={2}
          px={4}
        >
          <TagLabel> {tag} </TagLabel>
          <TagCloseButton onClick={() => removeTag(tag)} />
        </Tag>
      ))}

      <Input
        py={0}
        h={8}
        border={"none"}
        w={"max-content"}
        _focusVisible={false}
        onKeyDown={onEnter}
        onPaste={() => {
          return;
        }}
        {...rest}
      />
    </Flex>
  );
};

export { TagInput };
