import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Building2,
  Phone,
  MessageCircle,
  Share2,
  Compass,
  Calendar,
  ArrowLeft,
  CheckCircle,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
  Download,
  ShieldCheck,
  Tag,
  AlertCircle
} from 'lucide-react';
import { SEO } from './seo.jsx';

const STAGING_API = 'https://consbackend-staging.up.railway.app';
const PROD_API = 'https://consbackend-production.up.railway.app';

function getInitialApiBase() {
  if (typeof window !== 'undefined') {
    const search = window.location.search || '';
    const host = window.location.hostname || '';
    if (
      search.includes('env=staging') ||
      search.includes('staging=true') ||
      host.includes('staging') ||
      host.includes('localhost')
    ) {
      return STAGING_API;
    }
  }
  return import.meta.env.VITE_API_URL || PROD_API;
}

export function PropertySharePage() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const apiBase = getInitialApiBase();
    let isMounted = true;

    async function fetchProperty() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`${apiBase}/api/public/properties/${id}`);
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error('This property listing is not available or has been unlisted.');
          }
          throw new Error(`Failed to load property details (HTTP ${res.status})`);
        }
        const data = await res.json();
        if (isMounted) {
          setProperty(data.property || null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (id) {
      fetchProperty();
    }
    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: property?.title ? `${property.title} | MWAY Property` : 'MWAY Property Details',
          text: `Check out this property on MWAY: ${property?.title || ''} - ${property?.location || ''}`,
          url
        });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (_) {}
  };

  const images = property?.images || [];

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', paddingBottom: '60px' }}>
      <SEO
        title={property?.title ? `${property.title} - MWAY Property` : 'Property Details | MWAY'}
        description={
          property?.description ||
          'Verified plots, lands, and properties in Tamil Nadu with DTCP approval guidance on MWAY.'
        }
      />

      {/* Top Banner Navigation */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '16px 20px',
          position: 'sticky',
          top: 0,
          zIndex: 40
        }}
      >
        <div
          style={{
            maxWidth: '1000px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Link
            to="/services/land-property"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#0F172A',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '14px'
            }}
          >
            <ArrowLeft size={18} /> Back to Land & Property
          </Link>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handleShare}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: '1px solid #CBD5E1',
                backgroundColor: '#FFFFFF',
                color: '#334155',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <Share2 size={16} /> {copied ? 'Copied Link!' : 'Share'}
            </button>
            <Link
              to="/download"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '8px',
                backgroundColor: '#2563EB',
                color: '#FFFFFF',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 600
              }}
            >
              <Download size={16} /> Open in App
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '24px auto', padding: '0 16px' }}>
        {loading ? (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '40px',
              textAlign: 'center',
              border: '1px solid #E2E8F0'
            }}
          >
            <div
              style={{
                display: 'inline-block',
                width: '40px',
                height: '40px',
                border: '3px solid #E2E8F0',
                borderTopColor: '#2563EB',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}
            />
            <p style={{ marginTop: '16px', color: '#64748B', fontWeight: 500 }}>
              Loading property details...
            </p>
          </div>
        ) : error || !property ? (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '48px 24px',
              textAlign: 'center',
              border: '1px solid #E2E8F0'
            }}
          >
            <AlertCircle size={48} color="#EF4444" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A', marginBottom: '8px' }}>
              Listing Unavailable
            </h2>
            <p style={{ color: '#64748B', maxWidth: '480px', margin: '0 auto 24px' }}>
              {error || 'This property could not be found or may have been unlisted by the owner.'}
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                to="/services/land-property"
                style={{
                  padding: '10px 20px',
                  borderRadius: '10px',
                  backgroundColor: '#0F172A',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '14px'
                }}
              >
                Browse All Properties
              </Link>
              <Link
                to="/download"
                style={{
                  padding: '10px 20px',
                  borderRadius: '10px',
                  backgroundColor: '#2563EB',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '14px'
                }}
              >
                Download Customer App
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
            {/* Header info */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '24px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '16px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span
                      style={{
                        backgroundColor: '#EFF6FF',
                        color: '#2563EB',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: 700,
                        textTransform: 'uppercase'
                      }}
                    >
                      {property.property_type || 'Land & Property'}
                    </span>
                    <span
                      style={{
                        backgroundColor: '#DCFCE7',
                        color: '#16A34A',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <ShieldCheck size={14} /> JN Verified
                    </span>
                  </div>
                  <h1
                    style={{
                      fontSize: '24px',
                      fontWeight: 800,
                      color: '#0F172A',
                      margin: '0 0 8px 0',
                      lineHeight: 1.3
                    }}
                  >
                    {property.title}
                  </h1>
                  <p
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#64748B',
                      fontSize: '14px',
                      margin: 0
                    }}
                  >
                    <MapPin size={16} color="#94A3B8" /> {property.location || property.city || 'Tamil Nadu'}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '13px', color: '#64748B', fontWeight: 600 }}>Asking Price</div>
                  <div style={{ fontSize: '26px', fontWeight: 900, color: '#D97706' }}>
                    {property.price ? `₹ ${property.price}` : 'Price on Request'}
                  </div>
                </div>
              </div>
            </div>

            {/* Photos Section: 2-column grid */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '20px',
                border: '1px solid #E2E8F0'
              }}
            >
              <h2
                style={{
                  fontSize: '16px',
                  fontWeight: 700,
                  color: '#0F172A',
                  margin: '0 0 16px 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                Property Photos {images.length > 0 && <span style={{ color: '#64748B', fontSize: '13px' }}>({images.length})</span>}
              </h2>

              {images.length === 0 ? (
                <div
                  style={{
                    backgroundColor: '#F1F5F9',
                    borderRadius: '12px',
                    padding: '48px 20px',
                    textAlign: 'center',
                    color: '#64748B'
                  }}
                >
                  <Building2 size={40} color="#94A3B8" style={{ margin: '0 auto 10px' }} />
                  <p style={{ margin: 0, fontWeight: 500 }}>No photos uploaded for this listing.</p>
                </div>
              ) : (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: images.length === 1 ? '1fr' : 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px'
                  }}
                >
                  {images.slice(0, 4).map((url, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      style={{
                        position: 'relative',
                        aspectRatio: '4 / 3',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        backgroundColor: '#E2E8F0',
                        boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
                      }}
                    >
                      <img
                        src={url}
                        alt={`${property.title} photo ${idx + 1}`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.2s'
                        }}
                      />
                      {idx === 3 && images.length > 4 && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: 'rgba(0,0,0,0.6)',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '20px',
                            fontWeight: 700
                          }}
                        >
                          +{images.length - 4} More
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Specifications & Overview */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '24px',
                border: '1px solid #E2E8F0'
              }}
            >
              <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A', margin: '0 0 16px 0' }}>
                Property Overview
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '16px',
                  marginBottom: '20px'
                }}
              >
                <div style={{ backgroundColor: '#F8FAFC', padding: '14px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#64748B', fontWeight: 600 }}>Total Area</div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A', marginTop: '2px' }}>
                    {property.area || 'As specified'}
                  </div>
                </div>
                <div style={{ backgroundColor: '#F8FAFC', padding: '14px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#64748B', fontWeight: 600 }}>Property Type</div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A', marginTop: '2px' }}>
                    {property.property_type || 'Plot / Land'}
                  </div>
                </div>
                <div style={{ backgroundColor: '#F8FAFC', padding: '14px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#64748B', fontWeight: 600 }}>City / Region</div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A', marginTop: '2px' }}>
                    {property.city || 'Tamil Nadu'}
                  </div>
                </div>
                <div style={{ backgroundColor: '#F8FAFC', padding: '14px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#64748B', fontWeight: 600 }}>Verification</div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#16A34A', marginTop: '2px' }}>
                    Verified by JN
                  </div>
                </div>
              </div>

              {property.description && (
                <>
                  <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', margin: '16px 0 8px 0' }}>
                    Description
                  </h3>
                  <p style={{ color: '#475569', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
                    {property.description}
                  </p>
                </>
              )}

              {property.features && property.features.length > 0 && (
                <>
                  <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', margin: '20px 0 10px 0' }}>
                    Facilities & Highlights
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {property.features.map((feat, i) => (
                      <span
                        key={i}
                        style={{
                          backgroundColor: '#F1F5F9',
                          color: '#334155',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 600
                        }}
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Official Contact & Action Box */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '24px',
                border: '1px solid #E2E8F0',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}
            >
              <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A', margin: 0 }}>
                Contact MWAY Property Desk
              </h2>
              <p style={{ color: '#64748B', fontSize: '13px', margin: 0 }}>
                Directly connect with our verified property assistance desk for site visits, DTCP verification, and negotiation.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '12px',
                  marginTop: '6px'
                }}
              >
                <a
                  href="tel:+919384611201"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '12px 18px',
                    backgroundColor: '#0F172A',
                    color: '#FFFFFF',
                    borderRadius: '10px',
                    textDecoration: 'none',
                    fontWeight: 700,
                    fontSize: '14px'
                  }}
                >
                  <Phone size={18} /> Call +91 93846 11201
                </a>
                <a
                  href={`https://wa.me/919384611201?text=${encodeURIComponent(
                    `Hello MWAY Property Desk, I am interested in: ${property.title} (${property.location || property.city || ''}, ${property.price || ''}). Please share more details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '12px 18px',
                    backgroundColor: '#16A34A',
                    color: '#FFFFFF',
                    borderRadius: '10px',
                    textDecoration: 'none',
                    fontWeight: 700,
                    fontSize: '14px'
                  }}
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
              </div>

              {/* Mobile App CTA card */}
              <div
                style={{
                  marginTop: '12px',
                  backgroundColor: '#EFF6FF',
                  borderRadius: '12px',
                  padding: '18px',
                  border: '1px solid #BFDBFE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '14px'
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: '#1E40AF' }}>
                    Have the MWAY Customer App installed?
                  </div>
                  <div style={{ fontSize: '12px', color: '#3B82F6', marginTop: '2px' }}>
                    Book a site visit, view satellite maps, and navigate directly inside the app.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link
                    to="/download"
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#2563EB',
                      color: '#FFFFFF',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      fontWeight: 600,
                      fontSize: '13px'
                    }}
                  >
                    Get the App
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Modal */}
      {selectedImageIndex !== null && images.length > 0 && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.92)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '20px'
          }}
        >
          {/* Top bar with counter & close */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              color: '#FFFFFF',
              maxWidth: '1200px',
              width: '100%',
              margin: '0 auto'
            }}
          >
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#94A3B8' }}>
              {selectedImageIndex + 1} / {images.length}
            </div>
            <button
              onClick={() => setSelectedImageIndex(null)}
              style={{
                backgroundColor: 'rgba(255,255,255,0.15)',
                border: 'none',
                color: '#FFFFFF',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={22} />
            </button>
          </div>

          {/* Main image with left/right buttons */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              maxWidth: '1200px',
              width: '100%',
              margin: '0 auto'
            }}
          >
            {images.length > 1 && (
              <button
                onClick={() =>
                  setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))
                }
                style={{
                  position: 'absolute',
                  left: '10px',
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '50%',
                  width: '44px',
                  height: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 2
                }}
              >
                <ChevronLeft size={28} />
              </button>
            )}

            <img
              src={images[selectedImageIndex]}
              alt={`Property view ${selectedImageIndex + 1}`}
              style={{
                maxHeight: '75vh',
                maxWidth: '90vw',
                objectFit: 'contain',
                borderRadius: '8px'
              }}
            />

            {images.length > 1 && (
              <button
                onClick={() =>
                  setSelectedImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))
                }
                style={{
                  position: 'absolute',
                  right: '10px',
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '50%',
                  width: '44px',
                  height: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 2
                }}
              >
                <ChevronRight size={28} />
              </button>
            )}
          </div>

          <div style={{ textAlign: 'center', color: '#94A3B8', fontSize: '13px' }}>
            {property.title}
          </div>
        </div>
      )}
    </div>
  );
}

