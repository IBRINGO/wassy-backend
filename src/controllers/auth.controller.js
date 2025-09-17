// routes/auth.routes.js
const express = require('express');
const User = require('../models/User');
const Livreur = require('../models/Livreur');
const jwt = require('jsonwebtoken');


const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, phone: user.phone, type: user.type },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

exports.register = async (req, res) => {
  try {
    const { phone, nom, prenom, ville, type, organisation, address } = req.body;

    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({ message: 'Numéro déjà enregistré' });
    }

    const newUser = new User({ phone, nom, prenom, ville, type });
    const user = await newUser.save();

    if (type === 'Livreur') {
      const livreur = new Livreur({
        user: user._id,
        organisation,
        address
      });
      await livreur.save();
    }

    const token = generateToken(user);

    return res.status(201).json({
      message: 'Inscription réussie',
      token,
      user: {
        phone: user.phone,
        id: user._id,
        type: user.type,
        token
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { phone, password } = req.body;

    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(404).json({ message: 'Numéro non trouvé' });
    }


    const token = generateToken(user);

    return res.status(200).json({
      message: 'Connexion réussie',
      token,
      user: {
        phone: user.phone,
        id: user._id,
        type: user.type,
        token
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.logout = async (req, res) => {
  try {
    res.status(200).json({ message: 'Déconnexion réussie' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


