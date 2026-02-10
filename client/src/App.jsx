import { useState, useEffect, useRef, useCallback } from "react";

// ─── Configuration ───────────────────────────────────────────
const API_BASE = "http://localhost:3001/api";

// ─── State Abbreviation Lookup ───────────────────────────────
const STATE_MAP = {
  Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA",
  Colorado: "CO", Connecticut: "CT", Delaware: "DE", Florida: "FL", Georgia: "GA",
  Hawaii: "HI", Idaho: "ID", Illinois: "IL", Indiana: "IN", Iowa: "IA",
  Kansas: "KS", Kentucky: "KY", Louisiana: "LA", Maine: "ME", Maryland: "MD",
  Massachusetts: "MA", Michigan: "MI", Minnesota: "MN", Mississippi: "MS",
  Missouri: "MO", Montana: "MT", Nebraska: "NE", Nevada: "NV",
  "New Hampshire": "NH", "New Jersey": "NJ", "New Mexico": "NM", "New York": "NY",
  "North Carolina": "NC", "North Dakota": "ND", Ohio: "OH", Oklahoma: "OK",
  Oregon: "OR", Pennsylvania: "PA", "Rhode Island": "RI", "South Carolina": "SC",
  "South Dakota": "SD", Tennessee: "TN", Texas: "TX", Utah: "UT",
  Vermont: "VT", Virginia: "VA", Washington: "WA", "West Virginia": "WV",
  Wisconsin: "WI", Wyoming: "WY", "District of Columbia": "DC"
};

// ─── Color Theme ─────────────────────────────────────────────
const theme = {
  bg: "#F7F5F0",
  card: "#FFFFFF",
  primary: "#1B6B4A",
  primaryLight: "#E8F5EC",
  primaryDark: "#0D4A30",
  accent: "#E8943A",
  accentLight: "#FFF3E0",
  danger: "#C62828",
  dangerLight: "#FFEBEE",
  text: "#1A1A1A",
  textMuted: "#5A5A5A",
  border: "#E0DDD5",
  shield: "#1565C0",
  shieldLight: "#E3F2FD",
  water: "#0277BD",
  waterLight: "#E1F5FE"
};

// ─── Utility Components ──────────────────────────────────────

function Icon({ type, size = 24, color = theme.primary }) {
  const icons = {
    search: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
    shield: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    dollar: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    home: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/>
      </svg>
    ),
    phone: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    globe: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    check: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    alert: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    droplet: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
      </svg>
    ),
    zap: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    heart: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    arrow: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
      </svg>
    ),
    info: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
      </svg>
    ),
    map: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  };
  return icons[type] || null;
}

function SkipLink() {
  return (
    <a
      href="#main-content"
      style={{
        position: "absolute", left: "-9999px", top: "auto",
        width: "1px", height: "1px", overflow: "hidden",
        zIndex: 9999, padding: "16px", background: theme.primary,
        color: "#fff", textDecoration: "none", fontWeight: "bold",
      }}
      onFocus={(e) => { e.target.style.left = "16px"; e.target.style.width = "auto"; e.target.style.height = "auto"; }}
      onBlur={(e) => { e.target.style.left = "-9999px"; e.target.style.width = "1px"; e.target.style.height = "1px"; }}
    >
      Skip to main content
    </a>
  );
}

// ─── US Cities by State (Major Cities) ──────────────────────

const US_CITIES = {
  AL: ["Birmingham","Montgomery","Huntsville","Mobile","Tuscaloosa","Hoover","Dothan","Auburn","Decatur","Madison"],
  AK: ["Anchorage","Fairbanks","Juneau","Wasilla","Sitka","Ketchikan","Kenai","Kodiak","Bethel","Palmer"],
  AZ: ["Phoenix","Tucson","Mesa","Chandler","Scottsdale","Glendale","Gilbert","Tempe","Peoria","Surprise","Yuma","Flagstaff"],
  AR: ["Little Rock","Fort Smith","Fayetteville","Springdale","Jonesboro","North Little Rock","Conway","Rogers","Pine Bluff","Bentonville"],
  CA: ["Los Angeles","San Diego","San Jose","San Francisco","Fresno","Sacramento","Long Beach","Oakland","Bakersfield","Anaheim","Santa Ana","Riverside","Stockton","Irvine","Chula Vista"],
  CO: ["Denver","Colorado Springs","Aurora","Fort Collins","Lakewood","Thornton","Arvada","Westminster","Pueblo","Boulder","Greeley","Longmont"],
  CT: ["Bridgeport","New Haven","Hartford","Stamford","Waterbury","Norwalk","Danbury","New Britain","Bristol","Meriden"],
  DE: ["Wilmington","Dover","Newark","Middletown","Bear","Glasgow","Brookside","Hockessin","Smyrna","Milford"],
  DC: ["Washington"],
  FL: ["Jacksonville","Miami","Tampa","Orlando","St. Petersburg","Hialeah","Tallahassee","Fort Lauderdale","Port St. Lucie","Cape Coral","Pembroke Pines","Hollywood","Gainesville"],
  GA: ["Atlanta","Augusta","Columbus","Macon","Savannah","Athens","Sandy Springs","Roswell","Johns Creek","Albany","Warner Robins","Alpharetta"],
  HI: ["Honolulu","Pearl City","Hilo","Kailua","Waipahu","Kaneohe","Mililani Town","Kahului","Ewa Gentry","Kihei"],
  ID: ["Boise","Meridian","Nampa","Idaho Falls","Caldwell","Pocatello","Coeur d'Alene","Twin Falls","Post Falls","Lewiston"],
  IL: ["Chicago","Aurora","Joliet","Naperville","Rockford","Springfield","Elgin","Peoria","Champaign","Waukegan","Cicero","Bloomington"],
  IN: ["Indianapolis","Fort Wayne","Evansville","South Bend","Carmel","Fishers","Bloomington","Hammond","Gary","Lafayette","Muncie","Terre Haute"],
  IA: ["Des Moines","Cedar Rapids","Davenport","Sioux City","Iowa City","Waterloo","Council Bluffs","Ames","Dubuque","West Des Moines","Ankeny","Urbandale"],
  KS: ["Wichita","Overland Park","Kansas City","Olathe","Topeka","Lawrence","Shawnee","Manhattan","Lenexa","Salina"],
  KY: ["Louisville","Lexington","Bowling Green","Owensboro","Covington","Richmond","Georgetown","Florence","Hopkinsville","Nicholasville"],
  LA: ["New Orleans","Baton Rouge","Shreveport","Metairie","Lafayette","Lake Charles","Kenner","Bossier City","Monroe","Alexandria"],
  ME: ["Portland","Lewiston","Bangor","South Portland","Auburn","Biddeford","Sanford","Saco","Augusta","Westbrook"],
  MD: ["Baltimore","Frederick","Rockville","Gaithersburg","Bowie","Hagerstown","Annapolis","College Park","Salisbury","Laurel"],
  MA: ["Boston","Worcester","Springfield","Cambridge","Lowell","Brockton","New Bedford","Quincy","Lynn","Fall River","Newton","Lawrence"],
  MI: ["Detroit","Grand Rapids","Warren","Sterling Heights","Ann Arbor","Lansing","Flint","Dearborn","Livonia","Troy","Kalamazoo"],
  MN: ["Minneapolis","St. Paul","Rochester","Bloomington","Duluth","Brooklyn Park","Plymouth","Maple Grove","Woodbury","St. Cloud","Eagan","Eden Prairie"],
  MS: ["Jackson","Gulfport","Southaven","Hattiesburg","Biloxi","Meridian","Tupelo","Olive Branch","Greenville","Horn Lake"],
  MO: ["Kansas City","St. Louis","Springfield","Columbia","Independence","Lee's Summit","O'Fallon","St. Joseph","St. Charles","Blue Springs","Joplin"],
  MT: ["Billings","Missoula","Great Falls","Bozeman","Butte","Helena","Kalispell","Havre","Anaconda","Miles City"],
  NE: ["Omaha","Lincoln","Bellevue","Grand Island","Kearney","Fremont","Hastings","Norfolk","North Platte","Columbus"],
  NV: ["Las Vegas","Henderson","Reno","North Las Vegas","Sparks","Carson City","Fernley","Elko","Mesquite","Boulder City"],
  NH: ["Manchester","Nashua","Concord","Derry","Dover","Rochester","Salem","Merrimack","Hudson","Londonderry"],
  NJ: ["Newark","Jersey City","Paterson","Elizabeth","Edison","Woodbridge","Lakewood","Toms River","Hamilton","Trenton","Clifton","Camden"],
  NM: ["Albuquerque","Las Cruces","Rio Rancho","Santa Fe","Roswell","Farmington","South Valley","Clovis","Hobbs","Alamogordo"],
  NY: ["New York City","Buffalo","Rochester","Yonkers","Syracuse","Albany","New Rochelle","Mount Vernon","Schenectady","Utica","White Plains","Troy"],
  NC: ["Charlotte","Raleigh","Greensboro","Durham","Winston-Salem","Fayetteville","Cary","Wilmington","High Point","Concord","Asheville","Greenville"],
  ND: ["Fargo","Bismarck","Grand Forks","Minot","West Fargo","Williston","Dickinson","Mandan","Jamestown","Wahpeton"],
  OH: ["Columbus","Cleveland","Cincinnati","Toledo","Akron","Dayton","Parma","Canton","Youngstown","Lorain","Hamilton","Springfield"],
  OK: ["Oklahoma City","Tulsa","Norman","Broken Arrow","Edmond","Lawton","Moore","Midwest City","Enid","Stillwater"],
  OR: ["Portland","Salem","Eugene","Gresham","Hillsboro","Beaverton","Bend","Medford","Springfield","Corvallis","Albany","Tigard"],
  PA: ["Philadelphia","Pittsburgh","Allentown","Reading","Scranton","Bethlehem","Lancaster","Harrisburg","Erie","York","Wilkes-Barre"],
  RI: ["Providence","Warwick","Cranston","Pawtucket","East Providence","Woonsocket","Coventry","Cumberland","North Providence","South Kingstown"],
  SC: ["Charleston","Columbia","North Charleston","Mount Pleasant","Rock Hill","Greenville","Summerville","Goose Creek","Hilton Head Island","Florence","Spartanburg"],
  SD: ["Sioux Falls","Rapid City","Aberdeen","Brookings","Watertown","Mitchell","Yankton","Huron","Pierre","Spearfish"],
  TN: ["Nashville","Memphis","Knoxville","Chattanooga","Clarksville","Murfreesboro","Franklin","Jackson","Johnson City","Bartlett","Hendersonville"],
  TX: ["Houston","San Antonio","Dallas","Austin","Fort Worth","El Paso","Arlington","Corpus Christi","Plano","Lubbock","Laredo","Irving","Garland","Amarillo","Frisco","McKinney"],
  UT: ["Salt Lake City","West Valley City","Provo","West Jordan","Orem","Sandy","Ogden","St. George","Layton","South Jordan","Lehi","Logan"],
  VT: ["Burlington","South Burlington","Rutland","Barre","Montpelier","Winooski","St. Albans","Newport","Vergennes","Middlebury"],
  VA: ["Virginia Beach","Norfolk","Chesapeake","Richmond","Newport News","Alexandria","Hampton","Roanoke","Portsmouth","Lynchburg","Fredericksburg","Suffolk"],
  WA: ["Seattle","Spokane","Tacoma","Vancouver","Bellevue","Kent","Everett","Renton","Spokane Valley","Federal Way","Yakima","Kirkland","Olympia"],
  WV: ["Charleston","Huntington","Morgantown","Parkersburg","Wheeling","Weirton","Fairmont","Martinsburg","Beckley","Clarksburg"],
  WI: ["Milwaukee","Madison","Green Bay","Kenosha","Racine","Appleton","Waukesha","Oshkosh","Eau Claire","Janesville","West Allis","La Crosse"],
  WY: ["Cheyenne","Casper","Laramie","Gillette","Rock Springs","Sheridan","Green River","Evanston","Riverton","Jackson"]
};

// ─── Location Input Component ───────────────────────────────

function LocationInput({ onLocationSelect, disabled }) {
  const [selectedState, setSelectedState] = useState("");
  const [cityInput, setCityInput] = useState("");
  const [showCities, setShowCities] = useState(false);
  const [filteredCities, setFilteredCities] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const cityRef = useRef(null);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowCities(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleStateChange = (e) => {
    const stateCode = e.target.value;
    setSelectedState(stateCode);
    setCityInput("");
    setShowCities(false);
    setHighlightIndex(-1);

    if (stateCode) {
      onLocationSelect({ state: stateCode, city: "" });
    }
  };

  const handleCityInput = (e) => {
    const val = e.target.value;
    setCityInput(val);
    setHighlightIndex(-1);

    if (val.length > 0 && selectedState && US_CITIES[selectedState]) {
      const matches = US_CITIES[selectedState].filter(c =>
        c.toLowerCase().startsWith(val.toLowerCase())
      );
      setFilteredCities(matches);
      setShowCities(matches.length > 0);
    } else {
      // Show all cities when focused with empty input
      if (selectedState && US_CITIES[selectedState]) {
        setFilteredCities(US_CITIES[selectedState]);
        setShowCities(true);
      } else {
        setShowCities(false);
      }
    }
  };

  const handleCityFocus = () => {
    if (selectedState && US_CITIES[selectedState]) {
      const cities = cityInput.length > 0
        ? US_CITIES[selectedState].filter(c => c.toLowerCase().startsWith(cityInput.toLowerCase()))
        : US_CITIES[selectedState];
      setFilteredCities(cities);
      setShowCities(cities.length > 0);
    }
  };

  const selectCity = (city) => {
    setCityInput(city);
    setShowCities(false);
    setHighlightIndex(-1);
    onLocationSelect({ state: selectedState, city });
  };

  const handleCityKeyDown = (e) => {
    if (!showCities || filteredCities.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex(prev => (prev < filteredCities.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex(prev => (prev > 0 ? prev - 1 : filteredCities.length - 1));
    } else if (e.key === "Enter" && highlightIndex >= 0) {
      e.preventDefault();
      selectCity(filteredCities[highlightIndex]);
    } else if (e.key === "Escape") {
      setShowCities(false);
    }
  };

  return (
    <div>
      {/* State Dropdown */}
      <label htmlFor="state-select" style={styles.label}>
        Select your state
      </label>
      <div style={styles.inputWrapper}>
        <span style={styles.inputIcon}><Icon type="map" size={20} color={theme.textMuted} /></span>
        <select
          id="state-select"
          value={selectedState}
          onChange={handleStateChange}
          disabled={disabled}
          style={{ ...styles.select, paddingLeft: 44 }}
          aria-describedby="state-help"
        >
          <option value="">-- Choose your state --</option>
          {Object.entries(STATE_MAP).map(([name, code]) => (
            <option key={code} value={code}>{name}</option>
          ))}
        </select>
      </div>
      <p id="state-help" style={styles.helpText}>
        We'll show you federal programs plus programs specific to your state.
      </p>

      {/* City Autocomplete (shown after state selected) */}
      {selectedState && (
        <div ref={dropdownRef} style={{ marginTop: 16, position: "relative" }}>
          <label htmlFor="city-input" style={styles.label}>
            City <span style={{ fontWeight: 400, color: theme.textMuted }}>(optional — helps find local programs)</span>
          </label>
          <div style={styles.inputWrapper}>
            <span style={styles.inputIcon}><Icon type="home" size={20} color={theme.textMuted} /></span>
            <input
              id="city-input"
              ref={cityRef}
              type="text"
              value={cityInput}
              onChange={handleCityInput}
              onFocus={handleCityFocus}
              onKeyDown={handleCityKeyDown}
              placeholder="Start typing your city..."
              disabled={disabled}
              style={styles.input}
              autoComplete="off"
              role="combobox"
              aria-expanded={showCities}
              aria-controls="city-listbox"
              aria-activedescendant={highlightIndex >= 0 ? `city-option-${highlightIndex}` : undefined}
              aria-describedby="city-help"
            />
          </div>

          {/* City Dropdown */}
          {showCities && filteredCities.length > 0 && (
            <ul
              id="city-listbox"
              role="listbox"
              aria-label="City suggestions"
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                maxHeight: 220,
                overflow: "auto",
                backgroundColor: "#fff",
                border: `1px solid ${theme.border}`,
                borderRadius: 10,
                margin: "4px 0 0 0",
                padding: "6px 0",
                listStyle: "none",
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                zIndex: 100,
              }}
            >
              {filteredCities.map((city, i) => (
                <li
                  key={city}
                  id={`city-option-${i}`}
                  role="option"
                  aria-selected={i === highlightIndex}
                  onClick={() => selectCity(city)}
                  onMouseEnter={() => setHighlightIndex(i)}
                  style={{
                    padding: "10px 16px",
                    cursor: "pointer",
                    fontSize: 15,
                    fontFamily: "'Nunito', sans-serif",
                    backgroundColor: i === highlightIndex ? theme.primaryLight : "transparent",
                    color: theme.text,
                    transition: "background-color 0.1s",
                  }}
                >
                  {city}
                </li>
              ))}
            </ul>
          )}
          <p id="city-help" style={styles.helpText}>
            Pick from the list or type your city name. This is optional.
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Program Card Component ──────────────────────────────────

function ProgramCard({ program, isState = false }) {
  const [expanded, setExpanded] = useState(false);
  const cardId = `program-${program.id || program.shortName || Math.random()}`;
  
  const typeConfig = {
    energy: { icon: "zap", color: theme.accent, bgColor: theme.accentLight, label: "Energy Bill Help" },
    energy_efficiency: { icon: "home", color: theme.primary, bgColor: theme.primaryLight, label: "Home Energy Savings" },
    water: { icon: "droplet", color: theme.water, bgColor: theme.waterLight, label: "Water Bill Help" },
    telecom: { icon: "phone", color: theme.shield, bgColor: theme.shieldLight, label: "Phone/Internet" },
  };

  const config = typeConfig[program.type] || typeConfig.energy;
  const isIneligible = program.likelyEligible === false;
  const isEligible = program.likelyEligible === true;
  const isUnknown = program.likelyEligible === null;

  // Format income threshold for display
  const formatMoney = (n) => n ? `$${n.toLocaleString()}` : "";

  return (
    <div style={{
      ...styles.programCard,
      ...(isIneligible ? { opacity: 0.65, borderColor: "#E0E0E0" } : {}),
      ...(isEligible ? { borderLeft: `4px solid #2E7D32` } : {}),
    }} role="article" aria-labelledby={`${cardId}-title`}>
      <div style={styles.cardHeader}>
        <div style={{ ...styles.typeBadge, backgroundColor: config.bgColor, color: config.color }}>
          <Icon type={config.icon} size={14} color={config.color} />
          <span style={{ marginLeft: 6, fontSize: 12, fontWeight: 600 }}>{config.label}</span>
        </div>
        {program.likelyEligible !== undefined && program.likelyEligible !== null && (
          <div style={{
            ...styles.eligBadge,
            backgroundColor: isEligible ? "#E8F5E9" : "#FFEBEE",
            color: isEligible ? "#2E7D32" : "#C62828"
          }}>
            <Icon type={isEligible ? "check" : "alert"} size={14} color={isEligible ? "#2E7D32" : "#C62828"} />
            <span style={{ marginLeft: 4, fontSize: 12, fontWeight: 600 }}>
              {isEligible ? "Likely eligible" : "Likely not eligible"}
            </span>
          </div>
        )}
      </div>

      <h3 id={`${cardId}-title`} style={styles.cardTitle}>
        {program.shortName || program.name}
      </h3>
      
      <p style={styles.cardSimple}>
        {program.simpleExplanation || program.description}
      </p>

      {/* Income threshold info */}
      {isIneligible && program.incomeThreshold && (
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "10px 14px", backgroundColor: "#FFEBEE",
          borderRadius: 8, marginBottom: 12, fontSize: 13, color: "#C62828"
        }}>
          <Icon type="info" size={16} color="#C62828" />
          <span>
            <strong>Income limit:</strong> {formatMoney(program.incomeThreshold)}/year for your household size. Your income exceeds this threshold.
          </span>
        </div>
      )}

      {isEligible && program.incomeThreshold && (
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "10px 14px", backgroundColor: "#E8F5E9",
          borderRadius: 8, marginBottom: 12, fontSize: 13, color: "#2E7D32"
        }}>
          <Icon type="check" size={16} color="#2E7D32" />
          <span>
            <strong>Income limit:</strong> {formatMoney(program.incomeThreshold)}/year. Your income is within this range.
          </span>
        </div>
      )}

      {(program.benefits?.amount || program.benefits) && (
        <div style={styles.benefitBox}>
          <Icon type="dollar" size={18} color={theme.primary} />
          <span style={styles.benefitText}>
            <strong>What you get:</strong> {typeof program.benefits === 'string' ? program.benefits : program.benefits.amount}
          </span>
        </div>
      )}

      <button
        onClick={() => setExpanded(!expanded)}
        style={styles.expandBtn}
        aria-expanded={expanded}
        aria-controls={`${cardId}-details`}
      >
        {expanded ? "Show less" : "How do I get this help?"}
        <span style={{ transform: expanded ? "rotate(90deg)" : "none", transition: "transform 0.2s", display: "inline-flex" }}>
          <Icon type="arrow" size={16} color={theme.primary} />
        </span>
      </button>

      {expanded && (
        <div id={`${cardId}-details`} style={styles.expandedContent} role="region" aria-label="Program details">
          {/* Eligibility */}
          <div style={styles.detailSection}>
            <h4 style={styles.detailTitle}>Who can get this?</h4>
            <p style={styles.detailText}>
              {program.eligibility?.simpleIncome || program.eligibility?.simpleIncome || program.eligibility?.income || "Contact the program for eligibility details."}
            </p>
            {program.eligibility?.otherRequirements && (
              <ul style={styles.reqList} role="list">
                {program.eligibility.otherRequirements.map((req, i) => (
                  <li key={i} style={styles.reqItem}>
                    <Icon type="check" size={14} color={theme.primary} />
                    <span style={{ marginLeft: 8 }}>{req}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* How to Apply */}
          <div style={styles.detailSection}>
            <h4 style={styles.detailTitle}>How to apply (it's easy!)</h4>
            <p style={styles.detailText}>
              {program.howToApply?.simpleSteps || (typeof program.howToApply === 'string' ? program.howToApply : null)}
            </p>
            {program.howToApply?.steps && (
              <ol style={styles.stepList} role="list">
                {program.howToApply.steps.map((step, i) => (
                  <li key={i} style={styles.stepItem}>
                    <span style={styles.stepNumber}>{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* Contact Info */}
          <div style={styles.contactRow}>
            {program.website && (
              <a
                href={program.website}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.contactLink}
                aria-label={`Visit ${program.shortName || program.name} website (opens in new tab)`}
              >
                <Icon type="globe" size={16} color={theme.primary} />
                <span style={{ marginLeft: 6 }}>Visit Website</span>
              </a>
            )}
            {program.phone && program.phone !== "See local agency" && (
              <a
                href={`tel:${program.phone.replace(/[^0-9+]/g, '')}`}
                style={styles.contactLink}
                aria-label={`Call ${program.phone}`}
              >
                <Icon type="phone" size={16} color={theme.primary} />
                <span style={{ marginLeft: 6 }}>{program.phone}</span>
              </a>
            )}
          </div>

          {program.season && (
            <p style={styles.seasonNote}>
              <strong>When:</strong> {program.season}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Disconnection Protection Banner ─────────────────────────

function ProtectionBanner({ protection, stateName }) {
  if (!protection) return null;

  const hasProt = protection.hasWinterMoratorium;
  const bgColor = hasProt ? "#E8F5E9" : "#FFF8E1";
  const borderColor = hasProt ? "#4CAF50" : "#FFB300";
  const iconColor = hasProt ? "#2E7D32" : "#F57F17";

  return (
    <div
      style={{
        ...styles.protectionBanner,
        backgroundColor: bgColor,
        borderLeft: `4px solid ${borderColor}`,
      }}
      role="region"
      aria-label={`Disconnection protection information for ${stateName}`}
    >
      <div style={styles.protectionHeader}>
        <Icon type="shield" size={22} color={iconColor} />
        <h3 style={{ ...styles.protectionTitle, color: iconColor }}>
          {hasProt ? `${stateName} Protects You!` : `Know Your Rights in ${stateName}`}
        </h3>
      </div>
      <p style={styles.protectionText}>
        {protection.simpleExplanation}
      </p>
    </div>
  );
}

// ─── Main Application ────────────────────────────────────────

export default function UtilityAidFinder() {
  const [address, setAddress] = useState(null);
  const [householdSize, setHouseholdSize] = useState("");
  const [income, setIncome] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const resultsRef = useRef(null);

  const handleAddressSelect = useCallback((loc) => {
    setAddress(loc);
    setError(null);
  }, []);

  const handleSearch = async () => {
    if (!address || !address.state) {
      setError("Please select your state so we can find programs near you.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        state: address.state,
        ...(address.city && { city: address.city }),
        ...(householdSize && { householdSize }),
        ...(income && { income }),
        ...(filter !== "all" && { utilityType: filter }),
      });

      const response = await fetch(`${API_BASE}/programs/search?${params}`);
      
      if (!response.ok) throw new Error("Failed to fetch programs");

      const data = await response.json();
      setResults(data);

      // Scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      // If API is not available, use embedded data
      console.warn("API not available, using sample data:", err);
      setResults(getSampleResults(address.state, householdSize ? parseInt(householdSize) : null, income ? parseFloat(income) : null));
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } finally {
      setLoading(false);
    }
  };

  const filteredFederal = results?.federalPrograms?.filter(p => {
    if (filter === "all") return true;
    if (filter === "energy") return ["energy", "energy_efficiency"].includes(p.type);
    return p.type === filter;
  }) || [];

  const filteredState = results?.statePrograms?.filter(p => {
    if (filter === "all") return true;
    if (filter === "energy") return ["energy", "energy_efficiency"].includes(p.type);
    return p.type === filter;
  }) || [];

  return (
    <div style={styles.page}>
      <SkipLink />

      {/* Header */}
      <header style={styles.header} role="banner">
        <div style={styles.headerInner}>
          <div style={styles.logoRow}>
            <div style={styles.logoCircle}>
              <Icon type="heart" size={28} color="#fff" />
            </div>
            <div>
              <h1 style={styles.appTitle}>Utility Aid Finder</h1>
              <p style={styles.appSubtitle}>Find free help paying your bills</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" style={styles.main} role="main">
        {/* Hero Section */}
        <section style={styles.hero} aria-label="Introduction">
          <h2 style={styles.heroTitle}>
            Struggling with utility bills?<br />
            <span style={styles.heroAccent}>You're not alone — and help is available.</span>
          </h2>
          <p style={styles.heroText}>
            Select your state below and we'll show you every program that can help pay your electric, gas, water, and phone bills. It's free, it's fast, and you might qualify for more than you think.
          </p>
        </section>

        {/* Search Form */}
        <section style={styles.searchSection} aria-label="Find assistance programs">
          <div style={styles.searchCard}>
            <h2 style={styles.searchTitle}>
              <Icon type="search" size={24} color={theme.primary} />
              <span style={{ marginLeft: 10 }}>Find Programs Near You</span>
            </h2>

            <div style={styles.formGrid}>
              {/* Address */}
              <div style={styles.formGroup}>
                <LocationInput onLocationSelect={handleAddressSelect} disabled={loading} />
                {address && (
                  <div style={styles.selectedAddress} role="status" aria-live="polite">
                    <Icon type="check" size={16} color={theme.primary} />
                    <span style={{ marginLeft: 6 }}>
                      {address.city ? `${address.city}, ${address.state}` : address.state} selected
                    </span>
                  </div>
                )}
              </div>

              {/* Household Size */}
              <div style={styles.formRow}>
                <div style={{ flex: 1 }}>
                  <label htmlFor="household-size" style={styles.label}>
                    How many people live in your home?
                  </label>
                  <select
                    id="household-size"
                    value={householdSize}
                    onChange={(e) => setHouseholdSize(e.target.value)}
                    disabled={loading}
                    style={styles.select}
                    aria-describedby="household-help"
                  >
                    <option value="">Optional</option>
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? "person" : "people"}</option>
                    ))}
                  </select>
                  <p id="household-help" style={styles.helpText}>
                    This helps check if your income qualifies.
                  </p>
                </div>

                <div style={{ flex: 1 }}>
                  <label htmlFor="income" style={styles.label}>
                    Yearly household income (before taxes)
                  </label>
                  <div style={styles.inputWrapper}>
                    <span style={styles.inputIcon}>$</span>
                    <input
                      id="income"
                      type="number"
                      placeholder="e.g. 35000"
                      value={income}
                      onChange={(e) => setIncome(e.target.value)}
                      disabled={loading}
                      style={{ ...styles.input, paddingLeft: 32 }}
                      aria-describedby="income-help"
                      min="0"
                    />
                  </div>
                  <p id="income-help" style={styles.helpText}>
                    Optional — helps us tell you if you qualify.
                  </p>
                </div>
              </div>
            </div>

            {error && (
              <div style={styles.errorBox} role="alert">
                <Icon type="alert" size={18} color={theme.danger} />
                <span style={{ marginLeft: 8 }}>{error}</span>
              </div>
            )}

            <button
              onClick={handleSearch}
              disabled={loading || !address}
              style={{
                ...styles.searchButton,
                opacity: loading || !address ? 0.6 : 1,
                cursor: loading || !address ? "not-allowed" : "pointer",
              }}
              aria-label="Search for assistance programs"
            >
              {loading ? (
                <span style={styles.spinner} aria-hidden="true" />
              ) : (
                <Icon type="search" size={20} color="#fff" />
              )}
              <span style={{ marginLeft: 10 }}>
                {loading ? "Searching..." : "Find My Programs"}
              </span>
            </button>
          </div>
        </section>

        {/* Results */}
        {results && (
          <section ref={resultsRef} style={styles.resultsSection} aria-label="Search results" aria-live="polite">
            {(() => {
              const allPrograms = [...filteredFederal, ...filteredState];
              const eligibleCount = allPrograms.filter(p => p.likelyEligible === true).length;
              const ineligibleCount = allPrograms.filter(p => p.likelyEligible === false).length;
              const hasIncomeData = income && householdSize;
              const noneEligible = hasIncomeData && eligibleCount === 0 && ineligibleCount > 0;

              return (
                <>
                  <div style={styles.resultsHeader}>
                    <h2 style={styles.resultsTitle}>
                      {allPrograms.length} programs found for{" "}
                      <span style={{ color: theme.primary }}>{results.stateName}</span>
                    </h2>
                    {hasIncomeData && (
                      <p style={{ margin: "6px 0 0", fontSize: 14, color: theme.textMuted }}>
                        Based on a household of {householdSize} with ${parseInt(income).toLocaleString()}/year income
                      </p>
                    )}
                    <p style={styles.resultsSubtitle}>
                      Last updated: {results.lastUpdated || "2026-02-09"}
                    </p>
                  </div>

                  {/* Eligibility Summary Banner */}
                  {hasIncomeData && (
                    <div style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      padding: "16px 20px", borderRadius: 12, marginBottom: 20,
                      backgroundColor: noneEligible ? "#FFEBEE" : eligibleCount > 0 ? "#E8F5E9" : theme.accentLight,
                      border: `1px solid ${noneEligible ? "#FFCDD2" : eligibleCount > 0 ? "#C8E6C9" : "#FFE0B2"}`,
                    }}>
                      <Icon
                        type={noneEligible ? "alert" : eligibleCount > 0 ? "check" : "info"}
                        size={22}
                        color={noneEligible ? "#C62828" : eligibleCount > 0 ? "#2E7D32" : "#E65100"}
                      />
                      <div>
                        {noneEligible ? (
                          <>
                            <strong style={{ color: "#C62828", fontSize: 15 }}>
                              Your income appears to exceed the limits for these programs.
                            </strong>
                            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5A5A5A", lineHeight: 1.5 }}>
                              Most utility assistance programs are designed for lower-income households. At ${parseInt(income).toLocaleString()}/year, you likely won't qualify for the programs below. However, you may still contact the programs directly — some have exceptions for emergencies, medical hardship, or other special circumstances.
                            </p>
                          </>
                        ) : eligibleCount > 0 ? (
                          <>
                            <strong style={{ color: "#2E7D32", fontSize: 15 }}>
                              You may qualify for {eligibleCount} program{eligibleCount !== 1 ? "s" : ""}!
                            </strong>
                            {ineligibleCount > 0 && (
                              <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5A5A5A" }}>
                                {ineligibleCount} other program{ineligibleCount !== 1 ? "s are" : " is"} shown below but your income likely exceeds their limits.
                              </p>
                            )}
                          </>
                        ) : (
                          <strong style={{ color: "#E65100", fontSize: 15 }}>
                            We couldn't determine eligibility for some programs. Check individual program details below.
                          </strong>
                        )}
                      </div>
                    </div>
                  )}

            {/* Filter Tabs */}
            <div style={styles.filterBar} role="tablist" aria-label="Filter programs by type">
              {[
                { value: "all", label: "All Programs" },
                { value: "energy", label: "Energy" },
                { value: "water", label: "Water" },
                { value: "telecom", label: "Phone/Internet" },
              ].map(tab => (
                <button
                  key={tab.value}
                  role="tab"
                  aria-selected={filter === tab.value}
                  onClick={() => setFilter(tab.value)}
                  style={{
                    ...styles.filterTab,
                    ...(filter === tab.value ? styles.filterTabActive : {}),
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Disconnection Protection */}
            <ProtectionBanner protection={results.disconnectionProtection} stateName={results.stateName} />

            {/* State Programs */}
            {filteredState.length > 0 && (
              <div style={styles.programGroup}>
                <h3 style={styles.groupTitle}>
                  <Icon type="map" size={20} color={theme.primary} />
                  <span style={{ marginLeft: 8 }}>{results.stateName} Programs</span>
                </h3>
                <div style={styles.cardGrid}>
                  {filteredState.map((prog, i) => (
                    <ProgramCard key={prog.id || i} program={prog} isState />
                  ))}
                </div>
              </div>
            )}

            {/* Federal Programs */}
            {filteredFederal.length > 0 && (
              <div style={styles.programGroup}>
                <h3 style={styles.groupTitle}>
                  <Icon type="shield" size={20} color={theme.shield} />
                  <span style={{ marginLeft: 8 }}>Federal Programs (Available Everywhere)</span>
                </h3>
                <div style={styles.cardGrid}>
                  {filteredFederal.map((prog, i) => (
                    <ProgramCard key={prog.id || i} program={prog} />
                  ))}
                </div>
              </div>
            )}

            {/* Additional Resources */}
            {results.additionalResources && (
              <div style={styles.resourcesSection}>
                <h3 style={styles.groupTitle}>
                  <Icon type="heart" size={20} color={theme.accent} />
                  <span style={{ marginLeft: 8 }}>More Ways to Get Help</span>
                </h3>
                <div style={styles.resourceGrid}>
                  {results.additionalResources.map((res, i) => (
                    <div key={res.id || i} style={styles.resourceCard}>
                      <h4 style={styles.resourceName}>{res.name}</h4>
                      <p style={styles.resourceDesc}>{res.simpleExplanation}</p>
                      <div style={styles.resourceLinks}>
                        {res.website && (
                          <a href={res.website} target="_blank" rel="noopener noreferrer" style={styles.resourceLink}>
                            Website
                          </a>
                        )}
                        {res.phone && (
                          <a href={`tel:${res.phone}`} style={styles.resourceLink}>
                            Call {res.phone}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty state */}
            {filteredFederal.length === 0 && filteredState.length === 0 && (
              <div style={styles.emptyState} role="status">
                <Icon type="info" size={48} color={theme.textMuted} />
                <p style={styles.emptyText}>
                  No programs found for this filter. Try selecting "All Programs" to see everything available.
                </p>
              </div>
            )}
                </>
              );
            })()}
          </section>
        )}


      </main>

      {/* Footer */}
      <footer style={styles.footer} role="contentinfo">
        <p style={styles.footerText}>
          Utility Aid Finder — Helping families stay connected. This is an informational tool.
          Program details may change. Always verify with the program directly.
        </p>
        <p style={styles.footerText}>
          © {new Date().getFullYear()} | Built with care
        </p>
      </footer>
    </div>
  );
}

// ─── Sample Data (fallback when API unavailable) ─────────────

function getSampleResults(state, householdSize, income) {
  const stateNames = {
    AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
    CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia",
    HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
    KS: "Kansas", KY: "Kentucky", LA: "Louisiana", MA: "Massachusetts", MI: "Michigan",
    MN: "Minnesota", MS: "Mississippi", MO: "Missouri", NE: "Nebraska", NV: "Nevada",
    NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina",
    OH: "Ohio", OR: "Oregon", PA: "Pennsylvania", SC: "South Carolina",
    TN: "Tennessee", TX: "Texas", VA: "Virginia", WA: "Washington",
    WI: "Wisconsin", DC: "District of Columbia"
  };

  const winterMoratoriumStates = ["AK","CO","CT","DC","DE","IA","ID","IL","IN","KS","MA","MI","MN","MO","NE","NJ","NM","NY","OH","OR","PA","WA","WI"];

  // 2025 Federal Poverty Level by household size (48 states + DC)
  const FPL = { 1: 15060, 2: 20440, 3: 25820, 4: 31200, 5: 36580, 6: 41960, 7: 47340, 8: 52720 };
  const FPL_AK = { 1: 18810, 2: 25540, 3: 32270, 4: 39000, 5: 45730, 6: 52460, 7: 59190, 8: 65920 };
  const FPL_HI = { 1: 17310, 2: 23500, 3: 29690, 4: 35880, 5: 42070, 6: 48260, 7: 54450, 8: 60640 };

  function getThreshold(fplPercent) {
    if (!householdSize) return null;
    const size = Math.min(Math.max(householdSize, 1), 8);
    const base = state === "AK" ? FPL_AK : state === "HI" ? FPL_HI : FPL;
    return Math.round(base[size] * (fplPercent / 100));
  }

  function checkElig(fplPercent) {
    if (!income || !householdSize) return {};
    const threshold = getThreshold(fplPercent);
    return { likelyEligible: income <= threshold, incomeThreshold: threshold };
  }

  return {
    stateName: stateNames[state] || state,
    lastUpdated: "2026-02-09",
    totalPrograms: 5,
    disconnectionProtection: {
      hasWinterMoratorium: winterMoratoriumStates.includes(state),
      simpleExplanation: winterMoratoriumStates.includes(state)
        ? `${stateNames[state] || state} has winter disconnection protections. Your utility may not be able to shut off your heat during cold months. Contact your utility or dial 2-1-1 for details specific to your situation.`
        : `${stateNames[state] || state} does not have a blanket winter disconnection ban. However, utilities must give you notice before disconnection and may be required to offer payment plans. Contact your utility for details.`
    },
    federalPrograms: [
      {
        id: "liheap", shortName: "LIHEAP", name: "Low Income Home Energy Assistance Program",
        type: "energy",
        simpleExplanation: "Think of it like a gift card for your energy bill. The government gives money to your electric or gas company to help pay what you owe. You don't have to pay it back — it's free help.",
        eligibility: { simpleIncome: "If your family doesn't make a lot of money, you probably qualify. For example, a family of 4 making about $46,000 or less per year likely qualifies.", otherRequirements: ["You must pay for your own heating or cooling", "You must live in the state where you apply"] },
        benefits: { amount: "$200 to $1,800 per year depending on your state" },
        howToApply: { simpleSteps: "Go online or visit your local community office. Bring your ID, a pay stub, and your utility bill. Fill out the form. They'll let you know in about a month if you qualify.", steps: ["Find your local LIHEAP office at liheapch.acf.gov", "Gather your ID, proof of income, and a recent utility bill", "Apply online, by mail, or in person", "Wait about 30-60 days for a decision"] },
        website: "https://www.acf.hhs.gov/ocs/low-income-home-energy-assistance-program-liheap",
        phone: "Dial 2-1-1", season: "Typically October through May",
        ...checkElig(150),
      },
      {
        id: "lihwap", shortName: "LIHWAP", name: "Low Income Household Water Assistance Program",
        type: "water",
        simpleExplanation: "If you're behind on your water bill and worried they'll turn off your water, this program can help pay what you owe. The money goes straight to your water company.",
        eligibility: { simpleIncome: "Same as LIHEAP — if your family doesn't earn a lot, you likely qualify." },
        benefits: { amount: "Varies — can cover your entire past-due water balance" },
        howToApply: { simpleSteps: "Call your local community help office. Bring your ID and water bill. They handle the rest." },
        website: "https://www.acf.hhs.gov/ocs/programs/lihwap",
        phone: "Dial 2-1-1", season: "Year-round while funding lasts",
        ...checkElig(150),
      },
      {
        id: "wap", shortName: "WAP", name: "Weatherization Assistance Program",
        type: "energy_efficiency",
        simpleExplanation: "Imagine someone comes to your house and fixes it up so it stays warmer in winter and cooler in summer — for free. That means your energy bills go down every single month, forever.",
        eligibility: { simpleIncome: "A family of 4 making about $62,400 or less per year.", otherRequirements: ["Homeowners and renters can both apply", "Priority given to seniors, disabled, and families with young children"] },
        benefits: { amount: "Average $7,669 in free home energy improvements" },
        howToApply: { simpleSteps: "Call your state energy office. They send someone to check your home. Then they fix things for free to help lower your bills." },
        website: "https://www.energy.gov/scep/wap",
        phone: "Dial 2-1-1", season: "Year-round",
        ...checkElig(200),
      },
      {
        id: "lifeline", shortName: "Lifeline", name: "Lifeline Phone & Internet Discount",
        type: "telecom",
        simpleExplanation: "You get money off your phone or internet bill every single month. It's like a permanent coupon for staying connected.",
        eligibility: { simpleIncome: "If you're on food stamps, Medicaid, or SSI, you automatically qualify. Otherwise, a family of 4 making about $42,000 or less." },
        benefits: { amount: "$9.25 per month discount on phone or internet" },
        howToApply: { simpleSteps: "Go to lifelinesupport.org or call 1-800-234-9473. Show proof you're on a government program or have low income." },
        website: "https://www.lifelinesupport.org",
        phone: "1-800-234-9473", season: "Year-round",
        ...checkElig(135),
      }
    ],
    statePrograms: [
      {
        id: `${state.toLowerCase()}-liheap`, name: `${stateNames[state] || state} LIHEAP`,
        type: "energy",
        simpleExplanation: `Free money to help pay your energy bill in ${stateNames[state] || state}. Contact your local community action agency to apply.`,
        eligibility: { simpleIncome: "Family of 4: about $46,800 or less per year." },
        benefits: "$200 - $1,000 depending on income and household size",
        howToApply: "Contact your local Community Action Agency or dial 2-1-1",
        phone: "211", website: "https://liheapch.acf.gov", season: "October - May",
        ...checkElig(150),
      }
    ],
    additionalResources: [
      { id: "211", name: "Dial 2-1-1", simpleExplanation: "Pick up your phone and dial 2-1-1. A real person will help you find local programs to pay your bills.", phone: "211", website: "https://www.211.org" },
      { id: "salvation-army", name: "Salvation Army", simpleExplanation: "Your local Salvation Army may be able to help pay an emergency utility bill.", phone: "See local office", website: "https://www.salvationarmyusa.org" },
      { id: "united-way", name: "United Way", simpleExplanation: "United Way helps connect you to local programs that can help pay your bills.", phone: "211", website: "https://www.unitedway.org" },
      { id: "modest-needs", name: "Modest Needs", simpleExplanation: "If you're working but had a surprise expense, Modest Needs can give you a grant to cover your utility bill.", phone: "See website", website: "https://www.modestneeds.org" },
    ]
  };
}

// ─── Styles ──────────────────────────────────────────────────

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: theme.bg,
    fontFamily: "'Nunito', 'Segoe UI', system-ui, sans-serif",
    color: theme.text,
  },
  header: {
    background: `linear-gradient(135deg, ${theme.primaryDark} 0%, ${theme.primary} 100%)`,
    padding: "16px 24px",
    borderBottom: `3px solid ${theme.accent}`,
  },
  headerInner: { maxWidth: 960, margin: "0 auto" },
  logoRow: { display: "flex", alignItems: "center", gap: 14 },
  logoCircle: {
    width: 48, height: 48, borderRadius: "50%",
    backgroundColor: "rgba(255,255,255,0.2)",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  appTitle: { margin: 0, fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.3px" },
  appSubtitle: { margin: 0, fontSize: 14, color: "rgba(255,255,255,0.85)", fontWeight: 500 },

  main: { maxWidth: 960, margin: "0 auto", padding: "0 20px 60px" },

  hero: { textAlign: "center", padding: "48px 20px 32px" },
  heroTitle: { fontSize: 28, fontWeight: 800, lineHeight: 1.3, margin: "0 0 16px", color: theme.text },
  heroAccent: { color: theme.primary },
  heroText: { fontSize: 17, lineHeight: 1.6, color: theme.textMuted, maxWidth: 640, margin: "0 auto" },

  searchSection: { marginBottom: 40 },
  searchCard: {
    backgroundColor: theme.card, borderRadius: 16, padding: "32px 28px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: `1px solid ${theme.border}`,
  },
  searchTitle: {
    display: "flex", alignItems: "center", fontSize: 20, fontWeight: 700,
    margin: "0 0 24px", color: theme.text,
  },

  formGrid: { display: "flex", flexDirection: "column", gap: 20 },
  formGroup: {},
  formRow: { display: "flex", gap: 16, flexWrap: "wrap" },

  label: {
    display: "block", fontSize: 14, fontWeight: 700, color: theme.text,
    marginBottom: 6, letterSpacing: "0.01em",
  },
  inputWrapper: { position: "relative" },
  inputIcon: {
    position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
    color: theme.textMuted, fontSize: 16, fontWeight: 600, pointerEvents: "none",
  },
  input: {
    width: "100%", padding: "12px 14px 12px 40px", fontSize: 16,
    border: `2px solid ${theme.border}`, borderRadius: 10,
    backgroundColor: "#FAFAF7", transition: "border-color 0.2s",
    outline: "none", boxSizing: "border-box", fontFamily: "inherit",
  },
  select: {
    width: "100%", padding: "12px 14px", fontSize: 16,
    border: `2px solid ${theme.border}`, borderRadius: 10,
    backgroundColor: "#FAFAF7", cursor: "pointer", fontFamily: "inherit",
    appearance: "auto", outline: "none", boxSizing: "border-box",
  },
  helpText: { fontSize: 12, color: theme.textMuted, margin: "4px 0 0", fontStyle: "italic" },
  selectedAddress: {
    display: "inline-flex", alignItems: "center", marginTop: 8,
    padding: "6px 12px", backgroundColor: theme.primaryLight, borderRadius: 8,
    fontSize: 13, fontWeight: 600, color: theme.primary,
  },

  errorBox: {
    display: "flex", alignItems: "center", padding: "12px 16px",
    backgroundColor: theme.dangerLight, borderRadius: 10, marginTop: 16,
    color: theme.danger, fontSize: 14, fontWeight: 600,
  },

  searchButton: {
    display: "flex", alignItems: "center", justifyContent: "center",
    width: "100%", padding: "16px 24px", marginTop: 24,
    background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryDark} 100%)`,
    color: "#fff", border: "none", borderRadius: 12, fontSize: 17,
    fontWeight: 700, fontFamily: "inherit", transition: "all 0.2s",
  },
  spinner: {
    width: 20, height: 20, border: "3px solid rgba(255,255,255,0.3)",
    borderTop: "3px solid #fff", borderRadius: "50%",
    animation: "spin 0.8s linear infinite", display: "inline-block",
  },

  // Results
  resultsSection: { marginTop: 40 },
  resultsHeader: { marginBottom: 24, textAlign: "center" },
  resultsTitle: { fontSize: 24, fontWeight: 800, margin: "0 0 6px" },
  resultsSubtitle: { fontSize: 13, color: theme.textMuted, margin: 0 },

  filterBar: {
    display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap",
    justifyContent: "center",
  },
  filterTab: {
    padding: "8px 18px", borderRadius: 20, border: `2px solid ${theme.border}`,
    backgroundColor: "transparent", fontSize: 14, fontWeight: 600,
    cursor: "pointer", fontFamily: "inherit", color: theme.textMuted,
    transition: "all 0.2s",
  },
  filterTabActive: {
    backgroundColor: theme.primary, color: "#fff", borderColor: theme.primary,
  },

  protectionBanner: {
    padding: "20px 24px", borderRadius: 12, marginBottom: 28,
  },
  protectionHeader: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8 },
  protectionTitle: { margin: 0, fontSize: 18, fontWeight: 700 },
  protectionText: { margin: 0, fontSize: 15, lineHeight: 1.6, color: theme.text },

  programGroup: { marginBottom: 36 },
  groupTitle: {
    display: "flex", alignItems: "center", fontSize: 18, fontWeight: 700,
    margin: "0 0 16px", color: theme.text, paddingBottom: 10,
    borderBottom: `2px solid ${theme.border}`,
  },
  cardGrid: { display: "flex", flexDirection: "column", gap: 16 },

  programCard: {
    backgroundColor: theme.card, borderRadius: 14, padding: "24px",
    border: `1px solid ${theme.border}`, transition: "box-shadow 0.2s",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
  },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 12 },
  typeBadge: {
    display: "inline-flex", alignItems: "center", padding: "4px 10px",
    borderRadius: 6, fontSize: 12, fontWeight: 600,
  },
  eligBadge: {
    display: "inline-flex", alignItems: "center", padding: "4px 10px",
    borderRadius: 6,
  },
  cardTitle: { margin: "0 0 8px", fontSize: 18, fontWeight: 700, color: theme.text, lineHeight: 1.3 },
  cardSimple: { margin: "0 0 14px", fontSize: 15, lineHeight: 1.6, color: theme.textMuted },

  benefitBox: {
    display: "flex", alignItems: "flex-start", gap: 10, padding: "12px 16px",
    backgroundColor: theme.primaryLight, borderRadius: 10, marginBottom: 14,
  },
  benefitText: { fontSize: 14, lineHeight: 1.5, color: theme.primaryDark },

  expandBtn: {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "8px 0", background: "none", border: "none",
    color: theme.primary, fontSize: 14, fontWeight: 700,
    cursor: "pointer", fontFamily: "inherit",
  },

  expandedContent: {
    marginTop: 16, paddingTop: 16,
    borderTop: `1px solid ${theme.border}`,
  },
  detailSection: { marginBottom: 18 },
  detailTitle: { margin: "0 0 6px", fontSize: 15, fontWeight: 700, color: theme.text },
  detailText: { margin: "0 0 8px", fontSize: 14, lineHeight: 1.6, color: theme.textMuted },
  reqList: { listStyle: "none", padding: 0, margin: 0 },
  reqItem: { display: "flex", alignItems: "flex-start", padding: "4px 0", fontSize: 14, color: theme.textMuted },
  stepList: { listStyle: "none", padding: 0, margin: 0, counterReset: "step" },
  stepItem: {
    display: "flex", alignItems: "flex-start", gap: 10, padding: "6px 0",
    fontSize: 14, color: theme.textMuted,
  },
  stepNumber: {
    minWidth: 24, height: 24, borderRadius: "50%",
    backgroundColor: theme.primaryLight, color: theme.primary,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 12, fontWeight: 700, flexShrink: 0,
  },

  contactRow: { display: "flex", gap: 16, flexWrap: "wrap", marginTop: 12 },
  contactLink: {
    display: "inline-flex", alignItems: "center", padding: "8px 14px",
    borderRadius: 8, border: `1.5px solid ${theme.primary}`,
    color: theme.primary, textDecoration: "none", fontSize: 13,
    fontWeight: 600, transition: "all 0.2s",
  },
  seasonNote: { marginTop: 12, fontSize: 13, color: theme.textMuted, fontStyle: "italic" },

  // Resources
  resourcesSection: { marginTop: 36, paddingTop: 24, borderTop: `2px solid ${theme.border}` },
  resourceGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 },
  resourceCard: {
    padding: "18px 20px", borderRadius: 12, border: `1px solid ${theme.border}`,
    backgroundColor: theme.card,
  },
  resourceName: { margin: "0 0 6px", fontSize: 15, fontWeight: 700 },
  resourceDesc: { margin: "0 0 10px", fontSize: 13, lineHeight: 1.5, color: theme.textMuted },
  resourceLinks: { display: "flex", gap: 10 },
  resourceLink: {
    fontSize: 13, fontWeight: 600, color: theme.primary,
    textDecoration: "none",
  },

  // Quick Help
  quickHelp: { marginTop: 40 },
  quickCard: {
    display: "flex", alignItems: "center", gap: 20, padding: "28px 32px",
    backgroundColor: theme.accentLight, borderRadius: 14,
    border: `2px solid ${theme.accent}`,
  },
  quickTitle: { margin: "0 0 6px", fontSize: 18, fontWeight: 700 },
  quickText: { margin: 0, fontSize: 15, lineHeight: 1.5, color: theme.textMuted },
  quickLink: { color: theme.accent, fontWeight: 700, fontSize: 18, textDecoration: "none" },

  // Empty
  emptyState: { textAlign: "center", padding: "48px 20px" },
  emptyText: { fontSize: 16, color: theme.textMuted, marginTop: 16 },

  // Footer
  footer: {
    textAlign: "center", padding: "24px 20px",
    borderTop: `1px solid ${theme.border}`, marginTop: 40,
  },
  footerText: { margin: "0 0 4px", fontSize: 13, color: theme.textMuted },
};

// Add keyframe animation for spinner
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');
    * { box-sizing: border-box; }
    body { margin: 0; }
    input:focus, select:focus, button:focus { outline: 3px solid #1B6B4A; outline-offset: 2px; }
    a:focus { outline: 3px solid #1B6B4A; outline-offset: 2px; }
    @media (max-width: 640px) {
      .formRow { flex-direction: column !important; }
    }
  `;
  document.head.appendChild(styleEl);
}
