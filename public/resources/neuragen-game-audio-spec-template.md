# NeuraGen — Interactive Game Audio & Wwise/FMOD Spec Template

A practical production specification template for indie, AA, and interactive teams integrating adaptive audio.

## 1. Project & Engine Profile
- **Engine & Version:** Unreal Engine 5.x / Unity 6 / Custom
- **Audio Middleware:** Audiokinetic Wwise / FMOD Studio / Native Web Audio
- **Target Platforms:** PC / Console / Mobile / Browser

## 2. Loudness & Headroom Targets
- **Integrated Loudness (Gameplay):** -23 LUFS (±1 LU) for Console/PC · -16 LUFS for Mobile/Web
- **True Peak Ceiling:** -1.0 dBTP
- **Bus Hierarchy:** `Master -> SFX_Combat / SFX_UI / Ambience / Music_Adaptive / Dialogue_VO`

## 3. Naming Convention & Event Schema
- `Play_<Category>_<Actor>_<Action>` (e.g., `Play_WPN_Plasma_Fire`, `Play_UI_Modal_Confirm`)
- `Set_State_<Group>_<Value>` (e.g., `Set_State_Music_Combat`)
- `RTPC_<Parameter_Name>` normalized `0–100` (e.g., `RTPC_Combat_Intensity`, `RTPC_Player_Health`)

## 4. Adaptive Music Stem Architecture
| Intensity Range | Active Stems | Transition Behavior |
|---|---|---|
| 0% – 25% (Exploration) | Ambient Pad + Sub Horizon | Crossfade 2.0s slew |
| 25% – 60% (Alert) | Ambient + Tactical Arpeggio Pulse | Bar-synced fade-in |
| 60% – 85% (Combat) | Pulse + Percussion + Sub Bass | 150ms attack / 2.2s release |
| 85% – 100% (Surge) | Full Mix + Crisis Lead + Stingers | Sidechain duck -3.5 dB on VO/SFX |

## 5. Voice Budget & Optimization Rules
- [ ] Assign max concurrent voice limits per weapon/enemy SoundBank.
- [ ] Configure distance attenuation curves + low-pass occlusion filters.
- [ ] Set virtual voice behavior (`KillVoice` for short UI/debris, `PlayFromElapsedTime` for music/ambience).
- [ ] Deliver dry stems (WAV 48kHz / 24-bit) plus middleware project archive.

---
Prepared by NeuraGen (https://neuragen.in) · hello@neuragen.in
