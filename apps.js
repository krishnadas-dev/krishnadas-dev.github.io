var APPS={
 "hashim": {
  "name": "Hashim Rewards",
  "where": "UAE · Retail",
  "about": "Loyalty app for Hashim Hypermarket. Shoppers show a digital card at checkout, collect points and redeem them on later purchases.",
  "features": [
   "Digital loyalty card",
   "Points balance and redemption",
   "Offers and news",
   "Store locator",
   "Feedback and profile"
  ],
  "play": "https://play.google.com/store/apps/details?id=com.azinova.loyaltyapp",
  "ios": "https://apps.apple.com/in/app/hashim-rewards/id6793891677",
  "iosId": "6793891677",
  "country": "in"
 },
 "broker": {
  "name": "Vacant List Broker",
  "where": "Qatar · Real estate",
  "about": "App for property brokers to manage listings and enquiries and share properties with clients.",
  "features": [
   "Rent and sale listings",
   "Property comparison",
   "Single and bulk sharing",
   "Enquiry tracking",
   "Search and filters",
   "Agent management"
  ],
  "play": "https://play.google.com/store/apps/details?id=com.tivoox.brokerapp2",
  "ios": "https://apps.apple.com/us/app/vacant-list-broker-app/id6747437667",
  "iosId": "6747437667"
 },
 "service": {
  "name": "Service Master",
  "where": "UAE · Home services",
  "about": "Booking app for cleaning, maintenance and home support services in Dubai.",
  "features": [
   "Home and office cleaning",
   "AC cleaning",
   "Handyman services",
   "Date and time booking",
   "Booking tracking"
  ],
  "play": "https://play.google.com/store/apps/details?id=com.emaid.servicemaster",
  "ios": "https://apps.apple.com/us/app/service-master-janitorial/id6758658089",
  "iosId": "6758658089"
 },
 "hygiene": {
  "name": "Solutions Hygiene",
  "where": "UAE · Home services",
  "about": "Booking app for a cleaning company serving homes and businesses in Abu Dhabi.",
  "features": [
   "Cleaning and pest control",
   "Flexible scheduling",
   "Special instructions",
   "Instant confirmation",
   "Same-day service"
  ],
  "play": "https://play.google.com/store/apps/details?id=com.emaid.solutionsHygiene",
  "ios": "https://apps.apple.com/us/app/solutions-hygiene/id6739796832",
  "iosId": "6739796832",
  "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a3/92/80/a3928010-542f-d819-c997-3d4b20d841d2/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg"
 },
 "nelt": {
  "name": "NELT",
  "where": "Saudi Arabia · Fuel distribution",
  "about": "App for a Saudi fuel distribution company that helps customers find the nearest fuel station.",
  "features": [
   "Station locator",
   "Customer services"
  ],
  "play": "https://play.google.com/store/apps/details?id=com.nelt.ksa",
  "ios": "https://apps.apple.com/us/app/nelt/id6474254829",
  "iosId": "6474254829",
  "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a0/4e/67/a04e674b-0b29-fb0a-4dd6-e25b7cfa571c/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg"
 },
 "elite": {
  "name": "EliteMaids",
  "where": "UAE · Home services",
  "about": "Booking app for a Dubai cleaning company.",
  "features": [
   "House, deep and move-out cleaning",
   "Day and time scheduling",
   "Custom instructions",
   "Cash, card and Apple Pay",
   "Offers"
  ],
  "play": "https://play.google.com/store/apps/details?id=com.emaid.elitemaids",
  "ios": "https://apps.apple.com/us/app/elitemaids/id1515735490",
  "iosId": "1515735490",
  "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/51/c4/13/51c41339-f8fc-0366-916f-bd12eedd1577/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg"
 },
 "crew": {
  "name": "Emaid Crew",
  "where": "Field staff · Home services",
  "about": "Work app for drivers and maids to follow daily schedules and booking changes in real time.",
  "features": [
   "Daily schedule",
   "Live booking updates",
   "Maid in and out status",
   "Work progress tracking",
   "Driver payment collection"
  ],
  "play": "https://play.google.com/store/apps/details?id=com.azinova.emaidcrewapp",
  "ios": "https://apps.apple.com/us/app/emaid-crew/id1588350638",
  "iosId": "1588350638",
  "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7f/b5/c2/7fb5c28f-09b4-37fb-ee56-d6aa7c2586ec/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg"
 },
 "pos": {
  "name": "Mogao Restaurant POS",
  "where": "Restaurant",
  "about": "Point-of-sale app for restaurant billing.",
  "features": [
   "Multi-payment checkout",
   "Sunmi printer",
   "Kitchen order tickets",
   "Happy-hour pricing"
  ]
 },
 "reserve": {
  "name": "Mogao Reservation",
  "where": "Restaurant",
  "about": "Lets restaurant customers book and manage seating in advance.",
  "features": [
   "Table reservation",
   "Booking management"
  ]
 }
};

/* Your own images win: images/<key>/icon.png and images/<key>/1.png ... 8.png (.jpg also works) */
function tryImg(base,ok,no){var e=['png','jpg'],i=0;(function next(){if(i>=e.length){if(no)no();return}var u=base+'.'+e[i++],m=new Image();m.onload=function(){ok(u)};m.onerror=next;m.src=u})()}

/* Apple's public lookup, loaded as a script so it works from any web host */
function appleData(key,done){
 var a=APPS[key];if(!a.iosId)return done(null);
 var fn='apple_'+key,s=document.createElement('script'),over=false;
 function end(d){if(over)return;over=true;done(d)}
 window[fn]=function(r){end(r.results&&r.results[0]||null)};
 s.onerror=function(){end(null)};setTimeout(function(){end(null)},8000);
 s.src='https://itunes.apple.com/lookup?id='+a.iosId+'&country='+(a.country||'us')+'&callback='+fn;
 document.head.appendChild(s);
}

function setIcon(box,url){var m=new Image();m.alt=APPS[box.dataset.icon].name+' icon';m.onload=function(){box.textContent='';box.appendChild(m)};m.src=url}
function loadIcon(box,data){
 var key=box.dataset.icon;
 tryImg('images/'+key+'/icon',function(u){setIcon(box,u)},function(){var u=data&&data.artworkUrl512||APPS[key].icon;if(u)setIcon(box,u)});
}
