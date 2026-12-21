import TicketModal from "../ticket/TicketModal";

function LogoutConfirmModal({ onCancel, isOpen, submit }) {
  return (
    <>
      <TicketModal
        size="sm"
        isOpen={isOpen}
        onClose={onCancel}
        title="Sign out?"
        LAction="Cancel"
        RAction="Sign out"
        RVariant="danger"
        submit={submit}
      >
        <p className="text-center">
          You'll need your email and password to sign back in.
        </p>
      </TicketModal>
    </>
  );
}

export default LogoutConfirmModal;
