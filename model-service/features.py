import librosa
import numpy as np
import torch
import torchaudio

def extract_features(audio_path):
    y, sr = librosa.load(audio_path, sr=None)
    
    # MFCC
    mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
    mfcc_delta = librosa.feature.delta(mfcc)
    mfcc_delta2 = librosa.feature.delta(mfcc, order=2)
    
    # Log-Mel Spectrogram
    mel_spec = librosa.feature.melspectrogram(y=y, sr=sr)
    log_mel_spec = librosa.power_to_db(mel_spec)
    
    # Spectral features
    spectral_centroid = librosa.feature.spectral_centroid(y=y, sr=sr)
    spectral_rolloff = librosa.feature.spectral_rolloff(y=y, sr=sr)
    
    # Spectral Flux (onset strength)
    onset_env = librosa.onset.onset_strength(y=y, sr=sr)
    
    return {
        "mfcc": mfcc.tolist(),
        "mfcc_delta": mfcc_delta.tolist(),
        "mfcc_delta2": mfcc_delta2.tolist(),
        "log_mel_spec": log_mel_spec.tolist(),
        "spectral_centroid": spectral_centroid.tolist(),
        "spectral_rolloff": spectral_rolloff.tolist(),
        "onset_env": onset_env.tolist()
    }
