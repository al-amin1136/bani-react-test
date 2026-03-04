import useCheckout from 'bani-react';

const BaniPayment = () => {
    const { BaniPopUp } = useCheckout();

    const handleOnClose = (response) => {
        console.log('Widget Closed:', response);
    };

    const handleOnSuccess = (response) => {
        console.log('Payment Successful:', response);
    };

    const handleSubmit = () => {
        BaniPopUp({
            amount: "3000",
            phoneNumber: "+2347063161311",
            email: "alaminabdulkareem@gmail.com",
            firstName: "Al-ameen",
            lastName: "Ak",
            merchantKey: "pub_test_0Y45A2X4ZT451VJVBVBFB", // Using example key from docs
            metadata: { custom_ref: 'custom_ref_001' },
            onClose: handleOnClose,
            callback: handleOnSuccess,
        });
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Bani Payment Integration</h1>
            <p>Click the button below to test the Bani payment widget.</p>
            <button
                onClick={handleSubmit}
                style={{
                    padding: '10px 20px',
                    fontSize: '16px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}
            >
                Pay Now (₦3,000)
            </button>
        </div>
    );
};

export default BaniPayment;
