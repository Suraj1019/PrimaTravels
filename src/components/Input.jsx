/* eslint-disable react/prop-types */
import { GridItem, FormControl, FormLabel, Input, Tooltip, Box } from "@chakra-ui/react";
import PropTypes from "prop-types";
import { useState } from "react";

const LabelInput = ({
    value,
    onChange,
    onBlur,
    name,
    placeholder,
    type,
    isRequired,
    pattern,
    isAutoCompleteOff,
    label,
    variant = 'filled',
    borderRadius = "lg",
    hint
}) => {
    const [isTooltipOpen, setIsTooltipOpen] = useState(false);
    const [isfocused, setIsfocused] = useState(false);
    const showTooltip = !!hint;
    return (
        <GridItem pos="relative" w={"100%"}>
            <FormControl w={"100%"}>
                <FormLabel fontSize="1rem" color={"#1A202C"} htmlFor={name}>{label}</FormLabel>
                <Tooltip
                    mt={2}
                    label={hint}
                    isOpen={showTooltip && isTooltipOpen}
                    // hasArrow
                    placement="bottom-start"
                    fontSize="sm"
                    bg="gray.700"
                    color="white"
                    minW="100%"
                >
                    <Box w="100%"
                        onMouseEnter={() => showTooltip && setIsTooltipOpen(true)}
                        onMouseLeave={() => isfocused == false ? setIsTooltipOpen(false) : undefined}
                    >
                        <Input
                            placeholder={placeholder}
                            _placeholder={{ fontSize: "sm", color: "#90A3BF" }}
                            id={name}
                            name={name}
                            variant={variant}
                            borderRadius={borderRadius}
                            type={type || "text"}
                            value={value || ""}
                            onChange={onChange}
                            required={isRequired}
                            autoComplete={isAutoCompleteOff ? "off" : "on"}
                            _focus={{
                                borderColor: "blue.500",
                                boxShadow: "0 0 0 1px blue.500",
                            }}
                            onFocus={() => {
                                setIsfocused(true)
                                showTooltip && setIsTooltipOpen(true)
                            }}
                            onBlur={(e) => {
                                onBlur?.(e)
                                setIsfocused(false)
                                setIsTooltipOpen(false)
                            }}
                            padding={pattern}
                            w={"100%"}
                            h={"56px"}
                            maxLength={name === "phoneNumber" || name === "whatsappNumber" ? "10" : undefined}
                        // sx={{
                        //     "&:focus + label, &:not(:placeholder-shown) + label": {
                        //         top: "-10px",
                        //         fontSize: "0.75rem",
                        //         color: "blue.500",
                        //     },
                        // }}
                        />
                        {/* <FormLabel
          htmlFor="segmentName"
          pos="absolute"
          top="8px"
          left="8px"
          fontSize="1rem"
          transition="all 0.2s ease-in-out"
          pointerEvents="none"
          bg="white"
          borderRadius={"lg"}
          px="1"
          zIndex={8}
        >
          <span>{placeholder}</span>
          {isRequired && <span style={{ color: "red" }}>{"*"}</span>}
        </FormLabel> */}
                    </Box>
                </Tooltip>
            </FormControl>
        </GridItem>
    );
};
LabelInput.propTypes = {
    value: PropTypes.string,
    type: PropTypes.string,
    label: PropTypes.string,
    onChange: PropTypes.func.isRequired,
    name: PropTypes.string.isRequired,
    placeholder: PropTypes.string.isRequired,
    isRequired: PropTypes.bool,
    isAutoCompleteOff: PropTypes.bool,
    variant: PropTypes.string,
    borderRadius: PropTypes.string,
    hint: PropTypes.string,
};

export default LabelInput;
