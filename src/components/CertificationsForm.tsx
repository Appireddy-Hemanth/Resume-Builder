import { Plus, Trash2, Award } from 'lucide-react';

type Certification = {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  credentialUrl: string;
};

type Props = {
  data: Certification[];
  onChange: (data: Certification[]) => void;
};

export default function CertificationsForm({ data, onChange }: Props) {
  const addCertification = () => {
    onChange([
      ...data,
      {
        id: crypto.randomUUID(),
        name: '',
        issuer: '',
        issueDate: '',
        expiryDate: '',
        credentialId: '',
        credentialUrl: '',
      },
    ]);
  };

  const updateCertification = (id: string, field: keyof Certification, value: string) => {
    onChange(
      data.map((cert) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      )
    );
  };

  const removeCertification = (id: string) => {
    onChange(data.filter((cert) => cert.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Award className="text-purple-600" size={24} />
          <h2 className="text-xl font-semibold text-gray-800">Certifications & Licenses</h2>
        </div>
        <button
          onClick={addCertification}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          <Plus size={18} />
          Add Certification
        </button>
      </div>

      {data.map((cert) => (
        <div key={cert.id} className="p-4 border border-purple-200 bg-purple-50 rounded-lg space-y-3">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
              <input
                type="text"
                placeholder="Certification Name *"
                value={cert.name}
                onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                className="px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Issuing Organization *"
                value={cert.issuer}
                onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                className="px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Issue Date (e.g., Jan 2024)"
                value={cert.issueDate}
                onChange={(e) => updateCertification(cert.id, 'issueDate', e.target.value)}
                className="px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Expiry Date (leave blank if no expiry)"
                value={cert.expiryDate}
                onChange={(e) => updateCertification(cert.id, 'expiryDate', e.target.value)}
                className="px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Credential ID"
                value={cert.credentialId}
                onChange={(e) => updateCertification(cert.id, 'credentialId', e.target.value)}
                className="px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <input
                type="url"
                placeholder="Credential URL"
                value={cert.credentialUrl}
                onChange={(e) => updateCertification(cert.id, 'credentialUrl', e.target.value)}
                className="px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => removeCertification(cert.id)}
              className="ml-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}

      {data.length === 0 && (
        <p className="text-center text-gray-500 py-8">No certifications added yet. Click "Add Certification" to get started.</p>
      )}
    </div>
  );
}
