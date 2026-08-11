import React from "react";
import { FaCopy } from "react-icons/fa";
import toast from "react-hot-toast";

const Give = () => {
  const copyAccount = async (accountNumber) => {
    try {
      await navigator.clipboard.writeText(accountNumber);

      toast.success("Account number copied successfully!", {
        duration: 3000,
      });
    } catch (error) {
      toast.error("Failed to copy account number.");
    }
  };

  const BankCard = ({ title, subtitle, bank, accountName, accountNumber }) => (
    <div className="bg-blue-50 rounded-xl p-6 shadow-md">
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      <p className="text-gray-600 mt-1 mb-6">{subtitle}</p>

      <div className="space-y-5">
        <div>
          <p className="text-gray-500 text-sm">Bank</p>
          <h3 className="text-xl font-semibold">{bank}</h3>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Account Name</p>
          <h3 className="text-xl font-semibold">{accountName}</h3>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Account Number</p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-2">
            <h3 className="text-2xl font-bold tracking-widest">
              {accountNumber}
            </h3>

            <button
              onClick={() => copyAccount(accountNumber)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 w-fit transition"
            >
              <FaCopy />
              Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 py-20 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        {/* Page Heading */}
        <h1 className="text-4xl font-bold text-center mb-4">
          Give & Support
        </h1>

        <p className="text-center text-gray-600 mb-12">
          Thank you for supporting the work of God. You can make your tithe,
          offering, or donation using any of the accounts below.
        </p>

        {/* Bank Accounts */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Naira Account */}
          <BankCard
            title="Bank Transfer Details"
            subtitle="Tithe and Offering - Naira Account"
            bank="ACCESS BANK"
            accountName="RCCG DIVINE ASSEMBLY"
            accountNumber="2142210909"
          />

          {/* USD Account */}
          <BankCard
            title="Bank Transfer Details"
            subtitle="Tithe and Offering - USD Account"
            bank="UBA BANK"
            accountName="RCCG DIVINE ASSEMBLY"
            accountNumber="2210610909"
          />

        </div>

        {/* Online Giving */}
        <div className="grid md:grid-cols-2 gap-5 mt-12">

          <button className="bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg text-lg font-semibold transition">
            Pay with Paystack
          </button>

          <button className="bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg text-lg font-semibold transition">
            Pay with Flutterwave
          </button>

        </div>
      </div>
    </div>
  );
};

export default Give;