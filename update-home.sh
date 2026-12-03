#!/bin/bash
# Update Home page with messaging review changes

# HOME-01: H1 change
sed -i "s|<h1>Reimagining waste\.<br/><span>Creating industrial value\.</span></h1>|<h1>Developing modular projects<br/>that recover value from residual waste.</h1>|" src/App.jsx

# HOME-02: Hero detail - new value proposition  
sed -i "s|From residual waste to valuable industrial molecules\.|NZP develops modular Waste-to-Value projects that turn qualified residual waste into syngas, hydrogen, CO and useful energy, built around your feedstock, site and nearby demand.|" src/App.jsx

# HOME-04: Primary CTA - "Start a project screen"
sed -i "s|Assess your project|Start a project screen|g" src/App.jsx

# SW-04: Other CTA updates
sed -i "s|Assess my residual stream|Screen my residual stream|g" src/App.jsx
sed -i "s|Assess my energy requirement|Screen my energy site|g" src/App.jsx
sed -i "s|Assess my molecule requirement|Screen my molecule demand|g" src/App.jsx

# HOME-06: I need firm, secure energy -> I need local power or heat
sed -i "s|I need firm, secure energy|I need local power or heat|" src/App.jsx
sed-i "s|Could local residual materials provide controllable power or useful heat?|Could local residual materials supply controllable power or useful heat to my site, after the plant's own use?|" src/App.jsx

echo "✅ Home page updates applied"
