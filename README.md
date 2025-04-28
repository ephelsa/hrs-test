# Bluetooth Challenge

Your challenge is to implement any bluetooth device that you have handy into an Ionic application for Android. This should be extremely basic visually since we are specifically interested in the bluetooth implementation.

If you do not have a bluetooth device available and would be unable to complete this task, please let us know.

# Requirements 

Implement any BLE peripheral that you have into the sample Ionic app that has been provided to you, including the following bluetooth interactions:  
- [x] Scanning for devices and showing a list that you can select to pair from
- [x] Pairing the device
- [x] Transmitting data and showing visually
- [x] Disconnecting from the device
- [ ] Include some unit tests
  
The visuals are not important as long as there is something to show that these actions have been completed (ie. a list of scanned devices that you can choose to pair with, and some visual representation of the data). This is a starter app for Ionic, so you are welcome to use an appropriate plugin. This plugin has been added already but feel free to use something else - https://github.com/capacitor-community/bluetooth-le. If you find yourself going beyond the allotted hours, please note your path forward and what you intended to do to complete the app. 

# Submission  

## Details

Well, the project is designed to allow connections with BLE devices, because all the services and characteristics are available (not all of them are working, just the stuff that is casteable to string).

For my tests, I've used my TV and my piano Roland FP-30X.

[Demo](https://github.com/ephelsa/hrs-test/blob/main/media/video.mp4)

## Comments

There is a bunch of things that can be improved. But just for the purposes of _"it's working faster as possible"_ - it is what it is.

# Requirements for Running this Repo

Node >=16 & NPM  
- Recommend using nvm to install & manage node versions - https://github.com/nvm-sh/nvm
- `nvm install 16`  
- `nvm use 16`  
  
Ionic CLI 7.1.1  
- `npm i -g @ionic/cli@7.1.1`  

# Run project for development

Install dependencies  
- `npm install`

Run project in browser @ `http://localhost:4200/`   
- `npm run start`

Run On Android

# Add Android Platform
- `npm install @capacitor/android`
- `npx cap add android`
- Ensure that you have a www/ assets folder in the root; please add one and drop in a copy of the index.html from the src/ folder

# Open Android Studio
- Confirm you are using the embedded JDK of 11 or above
- Run the build and run directly on device

# Make Changes to the Src Files
- `npm run build`
- `npx cap copy`
- Re-run on the device from Android Studio

Documentation for reference: https://capacitorjs.com/docs/android

If you are more comfortable completing the challenge in a native Android application, feel free to do so. 
