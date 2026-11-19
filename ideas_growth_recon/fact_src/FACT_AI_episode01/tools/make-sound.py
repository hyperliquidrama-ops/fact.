"""Reproducible original editorial bed, paper swishes and soft accents."""
import json, wave
from pathlib import Path
import numpy as np
cfg=json.loads(Path('episode.json').read_text());sr=48000;duration=cfg['duration'];n=round(duration*sr);time=np.arange(n)/sr
track=np.zeros((n,2),dtype=np.float64);rng=np.random.default_rng(20261117)
def add(at,signal,pan=0):
 start=round(at*sr);a=max(0,start);b=min(n,start+len(signal))
 if b<=a:return
 signal=signal[a-start:b-start];track[a:b,0]+=signal*np.sqrt((1-pan)/2);track[a:b,1]+=signal*np.sqrt((1+pan)/2)
def paper(at,length=.34,vol=.12,pan=0):
 x=np.arange(round(length*sr))/sr;noise=rng.normal(0,1,len(x));low=np.convolve(noise,np.ones(10)/10,'same');high=noise-np.convolve(noise,np.ones(25)/25,'same')
 env=np.sin(np.pi*x/length)**1.6;flutter=.65+.35*np.sin(2*np.pi*37*x)**2
 add(at,vol*(low*.78+high*.065)*env*flutter,pan)
def tone(at,freq,vol=.06,length=.65,pan=0):
 x=np.arange(round(length*sr))/sr;env=(1-np.exp(-x*180))*np.exp(-x*8)
 add(at,vol*env*(np.sin(2*np.pi*freq*x)+.16*np.sin(2*np.pi*freq*2.005*x)),pan)
def contact(at,vol=.18):
 x=np.arange(round(.28*sr))/sr;noise=rng.normal(0,1,len(x));env=(1-np.exp(-x*260))*np.exp(-x*24)
 add(at,vol*env*(np.sin(2*np.pi*(105*x-42*x*x))+.12*noise))
fade=np.minimum(1,time/.9)*np.minimum(1,(duration-time)/1.3)
for freq,volume in [(73.416,.019),(146.832,.008),(220,.005),(293.665,.004)]:
 for ch in [0,1]:track[:,ch]+=volume*np.sin(2*np.pi*(freq+(ch*2-1)*.1)*time)*(.82+.18*np.sin(2*np.pi*.09*time+ch))*fade
for at,pan in [(.18,-.2),(1.18,-.3),(2.4,.3),(3.42,-.25),(4.72,0),(8.72,.2),(11.75,-.15),(14.75,0),(16.77,0),(18.72,0),(20.18,.1),(23.35,-.2),(25.25,.2),(27.6,-.25),(29.12,.2),(30.85,0)]:paper(at,pan=pan)
for i,at in enumerate([.8,1.7,2.94,4.02,5.4,10.8,12.3,15.4,17.5,19.3,21.5,26.0,29.6,32.0]):tone(at,[440,554.365,659.255,493.883][i%4],.055,pan=(-1 if i%2 else 1)*.15)
contact(5.36,.12);contact(24.52,.23);contact(25.66,.14)
track=np.tanh(track*1.4)*.9;track*=fade[:,None]
with wave.open('assets/pilot-sound.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((track*32767).astype('<i2').tobytes())
print(json.dumps({'duration':duration,'peak':float(np.max(np.abs(track))),'speech':False,'original':True}))
