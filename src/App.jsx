import { useState, useEffect } from 'react';
import { Country, State, City } from 'country-state-city';
import './App.css';

function App() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const countries = Country.getAllCountries();

  useEffect(() => {
    if (selectedCountry) {
      const countryStates = State.getStatesOfCountry(selectedCountry);
      setStates(countryStates);
      setSelectedState('');
      setCities([]);
      setSelectedCity('');
    } else {
      setStates([]);
      setCities([]);
    }
  }, [selectedCountry]);

  useEffect(() => {
    if (selectedState && selectedCountry) {
      const stateCities = City.getCitiesOfState(selectedCountry, selectedState);
      setCities(stateCities);
      setSelectedCity('');
    } else {
      setCities([]);
    }
  }, [selectedState, selectedCountry]);

  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);
  };

  const handleStateChange = (e) => {
    setSelectedState(e.target.value);
  };

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
  };

  const getSelectedCountryName = () => {
    return countries.find(c => c.isoCode === selectedCountry)?.name || '';
  };

  const getSelectedStateName = () => {
    return states.find(s => s.isoCode === selectedState)?.name || '';
  };

  const getSelectedCityName = () => {
    return cities.find(c => c.name === selectedCity)?.name || '';
  };

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>🌍 Country Explorer</h1>
          <p>Explore countries, states, and cities around the world</p>
        </div>

        <div className="selector-grid">
          <div className="selector-card">
            <label htmlFor="country">
              <span className="label-icon">🌎</span>
              Country
            </label>
            <select
              id="country"
              value={selectedCountry}
              onChange={handleCountryChange}
              className="select-box"
            >
              <option value="">Select a country</option>
              {countries.map((country) => (
                <option key={country.isoCode} value={country.isoCode}>
                  {country.flag} {country.name}
                </option>
              ))}
            </select>
            {selectedCountry && (
              <div className="info-badge">
                {countries.find(c => c.isoCode === selectedCountry)?.flag} {getSelectedCountryName()}
              </div>
            )}
          </div>

          <div className="selector-card">
            <label htmlFor="state">
              <span className="label-icon">🏛️</span>
              State / Province
            </label>
            <select
              id="state"
              value={selectedState}
              onChange={handleStateChange}
              className="select-box"
              disabled={!selectedCountry}
            >
              <option value="">
                {selectedCountry ? 'Select a state' : 'Select a country first'}
              </option>
              {states.map((state) => (
                <option key={state.isoCode} value={state.isoCode}>
                  {state.name}
                </option>
              ))}
            </select>
            {selectedState && (
              <div className="info-badge">
                📍 {getSelectedStateName()}
              </div>
            )}
          </div>

          <div className="selector-card">
            <label htmlFor="city">
              <span className="label-icon">🏙️</span>
              City
            </label>
            <select
              id="city"
              value={selectedCity}
              onChange={handleCityChange}
              className="select-box"
              disabled={!selectedState}
            >
              <option value="">
                {selectedState ? 'Select a city' : 'Select a state first'}
              </option>
              {cities.map((city) => (
                <option key={city.name} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
            {selectedCity && (
              <div className="info-badge">
                🏙️ {getSelectedCityName()}
              </div>
            )}
          </div>
        </div>

        {selectedCountry && (
          <div className="summary-card">
            <h3>📋 Selection Summary</h3>
            <div className="summary-content">
              <div className="summary-item">
                <strong>Country:</strong> 
                <span>{countries.find(c => c.isoCode === selectedCountry)?.flag} {getSelectedCountryName()}</span>
              </div>
              {selectedState && (
                <div className="summary-item">
                  <strong>State:</strong>
                  <span>{getSelectedStateName()}</span>
                </div>
              )}
              {selectedCity && (
                <div className="summary-item">
                  <strong>City:</strong>
                  <span>{getSelectedCityName()}</span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{countries.length}</div>
            <div className="stat-label">Countries</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{states.length}</div>
            <div className="stat-label">States Available</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{cities.length}</div>
            <div className="stat-label">Cities Available</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
