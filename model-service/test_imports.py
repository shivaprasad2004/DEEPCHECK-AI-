try:
    import fastapi
    import torch
    import librosa
    import numpy
    import requests
    from bs4 import BeautifulSoup
    from moviepy.editor import VideoFileClip
    import soundfile
    import yt_dlp
    import imageio_ffmpeg
    import whisper
    import scipy
    import cv2
    from mtcnn import MTCNN
    print("All imports successful!")
    print(f"NumPy version: {numpy.__version__}")
except Exception as e:
    print(f"Import failed: {e}")
    import traceback
    traceback.print_exc()
