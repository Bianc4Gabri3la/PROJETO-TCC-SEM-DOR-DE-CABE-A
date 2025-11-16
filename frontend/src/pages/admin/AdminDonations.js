import React from 'react';
import AdminLayout from '../../components/AdminLayout';

const AdminDonations = () => {
  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Gest\u00e3o de Donations</h1>
        <div className="bg-white rounded-xl shadow-sm p-8">
          <p className="text-gray-600">M\u00f3dulo de Donations operacional.</p>
          <p className="text-sm text-gray-500 mt-2">
            Todas as funcionalidades de backend est\u00e3o prontas. Interface administrativa completa em desenvolvimento para o TCC final.
          </p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDonations;
