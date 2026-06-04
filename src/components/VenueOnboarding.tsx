import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Building, ArrowRight, Check, Upload, MapPin } from 'lucide-react';

export const VenueOnboarding: React.FC = () => {
  const { addNewVenue, setActiveScreen } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    businessType: 'Cafe' as any,
    address: '',
    city: 'Pune',
    capacity: 150,
    description: '',
    contactEmail: '',
    contactPhone: '',
    image: '',
    licenseNumber: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addNewVenue({
      name: formData.name,
      businessType: formData.businessType,
      address: formData.address,
      city: formData.city,
      capacity: Number(formData.capacity),
      description: formData.description,
      images: formData.image ? [formData.image] : ['https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600&auto=format&fit=crop'],
      contactEmail: formData.contactEmail,
      contactPhone: formData.contactPhone
    });
    setActiveScreen('venue-dashboard');
  };

  return (
    <div className="venue-onboard-container card-premium">
      <div className="onboard-header text-center">
        <h2>Establish Your Venue Roster</h2>
        <p className="subtitle">Onboard your venue to discover trusted performers and manage event pipelines.</p>
      </div>

      <form onSubmit={handleSubmit} className="venue-form">
        <div className="form-group">
          <label className="form-label">Venue / Establishment Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="input-control" placeholder="The High Spirits Cafe" required />
        </div>

        <div className="form-group-row">
          <div className="form-group">
            <label className="form-label">Business Type</label>
            <select name="businessType" value={formData.businessType} onChange={handleChange} className="input-control">
              <option value="Cafe">Cafe</option>
              <option value="Restaurant">Restaurant</option>
              <option value="Hotel">Hotel</option>
              <option value="Pub">Pub</option>
              <option value="Club">Club</option>
              <option value="Event Space">Event Space</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Audience Seating/Standing Capacity</label>
            <input type="number" name="capacity" value={formData.capacity} onChange={handleChange} className="input-control" min={10} max={10000} required />
          </div>
        </div>

        <div className="form-group-row">
          <div className="form-group">
            <label className="form-label">Target City Hub</label>
            <select name="city" value={formData.city} onChange={handleChange} className="input-control">
              <option value="Pune">Pune</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Physical Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} className="input-control" placeholder="Koregaon Park, Lane 6" required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description (Curation Focus, Stage Details)</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleChange} 
            className="input-control" 
            rows={3} 
            placeholder="A vintage rooftop lounge focused on live blues, acoustics and Sufi vibes. We provide high-end sound rigs, a 5-piece monitor array, and sound mixing staff."
            required
          />
        </div>

        <div className="form-group-row">
          <div className="form-group">
            <label className="form-label">Contact Email</label>
            <input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange} className="input-control" placeholder="booking@venue.com" required />
          </div>
          <div className="form-group">
            <label className="form-label">Contact Phone</label>
            <input type="tel" name="contactPhone" value={formData.contactPhone} onChange={handleChange} className="input-control" placeholder="020-26123456" required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Cover Image Link (URL)</label>
          <input type="url" name="image" value={formData.image} onChange={handleChange} className="input-control" placeholder="https://images.unsplash.com/... (optional)" />
        </div>

        {/* Verification upload simulator */}
        <div className="verification-upload-mock">
          <label className="form-label">Verify Business License (GST or Shop Act License)</label>
          <div className="upload-container">
            <Upload size={18} />
            <div className="upload-info">
              <span>Simulate Upload Verification Document</span>
              <p>Supports GSTIN invoice, Shop Act License PDF</p>
            </div>
            <input 
              type="text" 
              name="licenseNumber" 
              value={formData.licenseNumber} 
              onChange={handleChange} 
              className="input-control text-xs" 
              placeholder="Enter GSTIN Number (e.g. 27AAAAA1111A1Z1)"
              style={{ maxWidth: '250px', padding: '0.4rem' }}
            />
          </div>
        </div>

        <div className="form-footer">
          <button type="submit" className="btn btn-primary btn-full-width">
            Register Venue & Launch Host Dashboard <Check size={16} />
          </button>
        </div>
      </form>

      <style>{`
        .venue-onboard-container {
          max-width: 680px;
          margin: 3rem auto;
          background-color: white;
          padding: 2.5rem;
        }

        .onboard-header {
          margin-bottom: 2rem;
        }

        .onboard-header h2 {
          font-size: 1.65rem;
          font-weight: 800;
        }

        .onboard-header .subtitle {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .venue-form {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .verification-upload-mock {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.25rem;
          margin-bottom: 1.5rem;
        }

        .upload-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border: 2px dashed var(--border-dark);
          border-radius: var(--radius-sm);
          padding: 1rem;
          background-color: white;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .upload-container svg {
          color: var(--text-muted);
        }

        .upload-info {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .upload-info span {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .upload-info p {
          font-size: 0.7rem;
          color: var(--text-secondary);
        }

        .form-footer {
          margin-top: 1.5rem;
        }

        @media (max-width: 600px) {
          .form-group-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .upload-container {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};
