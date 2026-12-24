# Machine Learning Driven Android Application for Flower Identification

An Android app that identifies flowers from the camera or the photo gallery, without an internet connection.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=flat&logo=tensorflow&logoColor=white)
![Keras](https://img.shields.io/badge/Keras-D00000?style=flat&logo=keras&logoColor=white)
![OpenCV](https://img.shields.io/badge/OpenCV-5C3EE8?style=flat&logo=opencv&logoColor=white)
![Google Colab](https://img.shields.io/badge/Google_Colab-F9AB00?style=flat&logo=googlecolab&logoColor=black)
![Android Studio](https://img.shields.io/badge/Android_Studio-3DDC84?style=flat&logo=android-studio&logoColor=white)
![TensorFlow Lite](https://img.shields.io/badge/TensorFlow_Lite-FFCA28?style=flat&logo=tensorflow&logoColor=black)

![Flower identification app](home.jpg){: .cover}

---

## The Problem

Many flower species look alike, and a phone in the field often has no connection to a cloud service. The goal was to recognise the species directly on the device, and to compare how the model performs on two different datasets.

---

## What I Built

- A deep learning model that recognises flower species
- A comparison of the model on the Oxford Flower Dataset and a custom dataset
- An Android app that classifies photos from the camera or gallery, fully offline

---

## How It Works

1. **Prepare the data:** images are resized, normalised and augmented.
2. **Train the model:** a convolutional network is trained with TensorFlow and Keras in Google Colab.
3. **Evaluate:** accuracy and loss are compared across the two datasets.
4. **Deploy:** the model is converted to TensorFlow Lite and added to the app in Android Studio.

---

## Results

The trained model runs inside the Android app and identifies flowers in real time, without a cloud service.

---

## Limits and Next Steps

The source code, model settings and parts of the dataset are not public, because the project was done for educational and research purposes at the University of Education, Lahore, Pakistan.

The same approach could support offline plant disease detection, wildlife identification or visual assistants in remote areas. The app itself could be improved with lower power use and with detection as well as classification.

---

## Project Details

**Author:** Mehrab Fajar  
**GitHub Repository:** Not public

**All rights reserved © University of Education, Lahore, Pakistan.**
