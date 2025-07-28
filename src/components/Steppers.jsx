import React, { useEffect } from "react";
import {
  Step,
  StepDescription,
  StepIcon,
  StepIndicator,
  StepNumber,
  StepSeparator,
  StepStatus,
  StepTitle,
  Stepper,
  useSteps,
  Box,
} from "@chakra-ui/react";

const Steppers = ({ activeStepIndex }) => {
  const steps = [{ title: "Basic" }, { title: "Vehicle" }, { title: "Bank" }];
  const { activeStep } = useSteps({
    index: activeStepIndex || 0,
    count: steps.length,
  });

  useEffect(() => {
    console.log(activeStep);
  }, [activeStepIndex]);

  return (
    <Stepper index={activeStep}>
      {steps.map((step, index) => (
        <Step key={index}>
          <StepIndicator>
            <StepStatus
              complete={<StepIcon />}
              incomplete={<StepNumber />}
              active={<StepNumber />}
            />
          </StepIndicator>

          <Box flexShrink="0">
            <StepTitle>{step.title}</StepTitle>
          </Box>

          <StepSeparator />
        </Step>
      ))}
    </Stepper>
  );
};

export default Steppers;
