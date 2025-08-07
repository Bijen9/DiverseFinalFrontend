import { RadioGroup, Radio } from "@mantine/core";

interface PaymentMethodProps {
  value: string;
  onChange: (value: string) => void;
}

export function PaymentMethod({ value, onChange }: PaymentMethodProps) {
  return (
    <RadioGroup
      value={value}
      onChange={onChange}
      label="Payment Method"
      className="mb-4"
    >
      <Radio value="credit" label="Credit or debit card" />
      <Radio value="apple" label="Apple Card" />
      <Radio value="google" label="Google Pay" />
    </RadioGroup>
  );
}