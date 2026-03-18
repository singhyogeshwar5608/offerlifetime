import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/register.css';

// Cloudinary configuration
const CLOUDINARY_CLOUD_NAME = 'drcfeoi6p';
const CLOUDINARY_UPLOAD_PRESET = 'offerlifeline';

const UserRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    state: '',
    city: '',
    profileImage: null,
    instagramName: '',
    facebookName: '',
    youtubeName: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
    acceptSocial: false
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  // Fetch countries from API on component mount
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoadingLocations(true);
        console.log('Fetching countries from API...');
        
        // Using universal-tutorial API (free, no auth required, CORS enabled)
        const response = await fetch('https://api.first.org/data/v1/countries');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('API Response:', result);
        
        if (result.status === 'OK' && result.data) {
          const countryList = Object.entries(result.data)
            .map(([code, country]) => ({
              name: country.country,
              code: code
            }))
            .sort((a, b) => a.name.localeCompare(b.name));
          
          setCountries(countryList);
          console.log('Countries loaded successfully:', countryList.length);
        } else {
          throw new Error('Invalid API response format');
        }
      } catch (error) {
        console.error('Error fetching countries:', error);
        setError('Failed to load countries. Please refresh the page.');
        
        // Fallback to basic list if API fails
        const fallbackCountries = [
          { name: 'India', code: 'IN' },
          { name: 'United States', code: 'US' },
          { name: 'United Kingdom', code: 'GB' },
          { name: 'Canada', code: 'CA' },
          { name: 'Australia', code: 'AU' }
        ];
        setCountries(fallbackCountries);
        console.log('Using fallback countries');
      } finally {
        setLoadingLocations(false);
      }
    };
    
    fetchCountries();
  }, []);

  // Fetch states when country changes
  useEffect(() => {
    if (!formData.country) {
      setStates([]);
      setCities([]);
      return;
    }
    
    const fetchStates = async () => {
      try {
        setLoadingLocations(true);
        console.log('Fetching states for country:', formData.country);
        
        // Using CountryStateCity API with proper headers
        const response = await fetch(
          `https://api.countrystatecity.in/v1/countries/${formData.country}/states`,
          {
            headers: {
              'X-CSCAPI-KEY': 'NHhvOEcyWk50N2Vna3VFTE00bFp3MjFKR0ZEOUhkZlg4RTk1MlJlaA=='
            }
          }
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('States fetched:', data?.length || 0);
        
        if (data && Array.isArray(data) && data.length > 0) {
          const stateList = data.map(state => ({
            name: state.name,
            code: state.iso2
          }));
          setStates(stateList);
        } else {
          setStates([]);
          console.log('No states found for country:', formData.country);
        }
      } catch (error) {
        console.error('Error fetching states:', error);
        setStates([]);
      } finally {
        setLoadingLocations(false);
      }
      
      setFormData(prev => ({ ...prev, state: '', city: '' }));
      setCities([]);
    };
    
    fetchStates();
  }, [formData.country]);

  // Fetch cities when state changes
  useEffect(() => {
    if (!formData.state || !formData.country) {
      setCities([]);
      return;
    }
    
    const fetchCities = async () => {
      try {
        setLoadingLocations(true);
        console.log('Fetching cities for state:', formData.state, 'country:', formData.country);
        
        // Using CountryStateCity API
        const response = await fetch(
          `https://api.countrystatecity.in/v1/countries/${formData.country}/states/${formData.state}/cities`,
          {
            headers: {
              'X-CSCAPI-KEY': 'NHhvOEcyWk50N2Vna3VFTE00bFp3MjFKR0ZEOUhkZlg4RTk1MlJlaA=='
            }
          }
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Cities fetched:', data?.length || 0);
        
        if (data && Array.isArray(data) && data.length > 0) {
          const cityList = data.map(city => ({
            name: city.name,
            code: city.id || city.name
          }));
          setCities(cityList);
        } else {
          setCities([]);
          console.log('No cities found for state:', formData.state);
        }
      } catch (error) {
        console.error('Error fetching cities:', error);
        setCities([]);
      } finally {
        setLoadingLocations(false);
      }
      
      setFormData(prev => ({ ...prev, city: '' }));
    };
    
    fetchCities();
  }, [formData.state, formData.country]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }
      setFormData({ ...formData, profileImage: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!formData.acceptTerms || !formData.acceptSocial) {
      setError('Please accept the required declarations before submitting.');
      return;
    }

    setLoading(true);

    try {
      let profileImageUrl = null;

      // Upload image to Cloudinary if provided
      if (formData.profileImage) {
        const cloudinaryFormData = new FormData();
        cloudinaryFormData.append('file', formData.profileImage);
        cloudinaryFormData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
        cloudinaryFormData.append('folder', 'offer-lifetime/profile-images');

        const cloudinaryResponse = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
          {
            method: 'POST',
            body: cloudinaryFormData,
          }
        );

        if (!cloudinaryResponse.ok) {
          throw new Error('Failed to upload image to Cloudinary');
        }

        const cloudinaryData = await cloudinaryResponse.json();
        profileImageUrl = cloudinaryData.secure_url;
      }

      // Prepare user data
      const userData = {
        name: formData.name,
        phone: formData.phone,
        country: formData.country,
        state: formData.state,
        city: formData.city,
        instagramName: formData.instagramName,
        facebookName: formData.facebookName,
        youtubeName: formData.youtubeName,
        profileImage: profileImageUrl
      };

      const result = await signUp(formData.email, formData.password, userData);
      
      if (result.success) {
        alert('Account created successfully! Please wait for admin approval.');
        navigate('/login');
      } else {
        setError(result.error || 'Failed to create account');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    }
    
    setLoading(false);
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-header">
          <div className="register-logo">
            <img src="/images/logo.png" alt="Offer Lifetime" />
          </div>
          <h1>
            🎉 Create Account
          </h1>
          <p>Join Offer Lifetime# and start winning amazing prizes!</p>
        </div>

        {error && <div className="error-alert">{error}</div>}

        <form onSubmit={handleSubmit} className="register-form">
          {/* Basic Information */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                FULL NAME
              </label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              MOBILE NUMBER
            </label>
            <input
              type="tel"
              name="phone"
              className="form-input"
              placeholder="+91 XXXXX XXXXX"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Location Fields - Country, State, City */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                COUNTRY
              </label>
              <select
                name="country"
                className="form-input"
                value={formData.country}
                onChange={handleChange}
                required
                disabled={loadingLocations && countries.length === 0}
              >
                <option value="">{loadingLocations && countries.length === 0 ? 'Loading countries...' : 'Select Country'}</option>
                {countries.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                STATE
              </label>
              <select
                name="state"
                className="form-input"
                value={formData.state}
                onChange={handleChange}
                required
                disabled={!formData.country || states.length === 0}
              >
                <option value="">{!formData.country ? 'Select country first' : (states.length === 0 ? 'Loading states...' : 'Select State')}</option>
                {states.map((state) => (
                  <option key={state.code} value={state.code}>
                    {state.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              CITY
            </label>
            <select
              name="city"
              className="form-input"
              value={formData.city}
              onChange={handleChange}
              required
              disabled={!formData.state || cities.length === 0}
            >
              <option value="">{!formData.state ? 'Select state first' : (cities.length === 0 ? 'Loading cities...' : 'Select City')}</option>
              {cities.map((city) => (
                <option key={city.code} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>


          {/* Profile Image */}
          <div className="form-group full-width">
            <label className="form-label">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              PROFILE IMAGE
            </label>
            <label htmlFor="profileImage" className={`image-upload-container ${imagePreview ? 'has-image' : ''}`}>
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="image-preview" />
              ) : (
                <div className="upload-icon">📷</div>
              )}
              <div className="upload-text">
                <p>Click to upload your photo</p>
                <span>PNG, JPG or GIF (MAX. 5MB)</span>
              </div>
            </label>
            <input
              type="file"
              id="profileImage"
              className="file-input"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {/* Social Media */}
          <div className="social-section">
            <div className="social-section-header">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
              Social Media Links (Required)
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  INSTAGRAM NAME
                </label>
                <input
                  type="text"
                  name="instagramName"
                  className="form-input"
                  placeholder="Instagram profile name"
                  value={formData.instagramName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                  FACEBOOK NAME
                </label>
                <input
                  type="text"
                  name="facebookName"
                  className="form-input"
                  placeholder="Facebook profile name"
                  value={formData.facebookName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
                YOUTUBE
              </label>
              <input
                type="text"
                name="youtubeName"
                className="form-input"
                placeholder="YouTube channel name"
                value={formData.youtubeName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Security */}
          <div className="security-section">
            <div className="security-section-header">
              <svg className="security-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              Security
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  PASSWORD
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="form-input"
                    placeholder="Min 6 characters"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password-btn"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-5 0-9.27-3.11-11-8 1.01-2.82 2.99-5.1 5.5-6.53"></path>
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c5 0 9.27 3.11 11 8-.64 1.79-1.72 3.38-3.11 4.62"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  CONFIRM PASSWORD
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    className="form-input"
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password-btn"
                    onClick={() => setShowConfirmPassword(prev => !prev)}
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    {showConfirmPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-5 0-9.27-3.11-11-8 1.01-2.82 2.99-5.1 5.5-6.53"></path>
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c5 0 9.27 3.11 11 8-.64 1.79-1.72 3.38-3.11 4.62"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="form-group full-width" style={{ marginTop: '0.5rem' }}>
            <label className="form-label" style={{ gap: '0.75rem' }}>
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                required
              />
              I accept the <Link to="/terms" style={{ color: '#667eea', fontWeight: 600 }}>Terms & Conditions</Link> of Offer Lifetime.
            </label>
          </div>

          <div className="form-group full-width" style={{ marginTop: '0.25rem' }}>
            <label className="form-label" style={{ gap: '0.75rem' }}>
              <input
                type="checkbox"
                name="acceptSocial"
                checked={formData.acceptSocial}
                onChange={handleChange}
                required
              />
              It is mandatory to follow our channel on Facebook and Instagram and subscribe to our YouTube channel.
            </label>
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-button" disabled={loading}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="8.5" cy="7" r="4"></circle>
              <line x1="20" y1="8" x2="20" y2="14"></line>
              <line x1="23" y1="11" x2="17" y2="11"></line>
            </svg>
            {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <div className="login-link">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
