import { useDisclosure } from "@mantine/hooks";
import { Modal, Button } from "@mantine/core";

interface RemoveButtonModalProps {
  triggerAlert: () => void;
}

const RemoveButtonModal = ({ triggerAlert }: RemoveButtonModalProps) => {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Modal opened={opened} onClose={close} title="Confirm Deletion" centered>
        Are you sure want to remove?
        <div className="space-x-3 pt-2">
          <Button onClick={triggerAlert}>Yes</Button>
          <Button className="bg-gray-200 text-gray-950" onClick={close}>
            No
          </Button>
        </div>
      </Modal>

      <Button variant="default" onClick={open}>
        Remove
      </Button>
    </>
  );
};

export default RemoveButtonModal;
