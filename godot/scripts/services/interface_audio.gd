extends Node

const RATE := 22050
const TRACKS := {
	"menu": {"tempo": 340, "lead": [220,0,262,294,330,0,294,262,196,0,220,262,247,0,196,0], "bass": [110,110,131,131,98,98,110,110,82,82,98,98,110,110,110,0], "wave": "triangle"},
	"grass": {"tempo": 300, "lead": [330,392,440,392,330,294,262,294,330,440,494,440,392,330,294,0], "bass": [131,0,196,0,147,0,220,0,165,0,247,0,196,0,147,0], "wave": "triangle"},
	"desert": {"tempo": 320, "lead": [294,311,370,392,440,392,370,311,294,0,247,294,311,294,220,0], "bass": [147,147,0,147,156,156,0,156,147,147,0,110,147,0,147,0], "wave": "saw"},
	"library": {"tempo": 380, "lead": [247,294,370,494,466,370,294,247,220,262,330,440,415,330,262,0], "bass": [124,0,185,0,110,0,165,0,98,0,147,0,110,0,124,0], "wave": "sine"},
	"hell": {"tempo": 260, "lead": [165,175,165,131,165,196,185,175,147,156,147,110,131,147,156,165], "bass": [82,82,87,82,82,82,98,87,73,73,78,73,65,73,78,82], "wave": "saw"}
}

var music := AudioStreamPlayer.new()
var effects := AudioStreamPlayer.new()
var cache: Dictionary = {}
var active_track := ""
var started := false
var click_stream: AudioStreamWAV

func _ready() -> void:
	add_child(music)
	add_child(effects)
	music.volume_db = -13.0
	effects.volume_db = -12.0
	click_stream = _make_cue([680.0], 0.045)

var current_volume := -1.0

func set_volume(value: float) -> void:
	var volume := clampf(value, 0.0, 1.0)
	if is_equal_approx(volume, current_volume):
		return
	current_volume = volume
	var offset := linear_to_db(maxf(0.001, volume / 0.7))
	music.volume_db = -13.0 + offset
	effects.volume_db = -12.0 + offset


func begin() -> void:
	started = true

func update_track(track: String, music_enabled: bool) -> void:
	if not started:
		return
	if not music_enabled:
		if music.playing:
			music.stop()
		active_track = ""
		return
	if track == active_track:
		return
	if not TRACKS.has(track):
		track = "menu"
	if not cache.has(track):
		cache[track] = _make_track(TRACKS[track])
	music.stream = cache[track]
	music.play()
	active_track = track

func click() -> void:
	if not started:
		return
	effects.stream = click_stream
	effects.play()

func _wave(phase: float, shape: String) -> float:
	match shape:
		"triangle": return 2.0 / PI * asin(sin(phase))
		"saw": return (2.0 * fposmod(phase / TAU, 1.0) - 1.0) * 0.65
	return sin(phase)

func _make_track(track: Dictionary) -> AudioStreamWAV:
	var lead: Array = track.lead
	var bass: Array = track.bass
	var frames_per_note := roundi(float(RATE) * float(track.tempo) / 1000.0)
	var frames := frames_per_note * lead.size()
	var data := PackedByteArray()
	data.resize(frames * 2)
	for note in lead.size():
		var lead_hz := float(lead[note])
		var bass_hz := float(bass[note % bass.size()])
		for frame in frames_per_note:
			var t := float(frame) / RATE
			var envelope := minf(1.0, minf(t / 0.012, (float(frames_per_note - frame) / RATE) / 0.035))
			var sample := 0.0
			if lead_hz > 0.0:
				sample += _wave(TAU * lead_hz * t, str(track.wave)) * 0.12
			if bass_hz > 0.0:
				sample += _wave(TAU * bass_hz * t, "triangle") * 0.14
			data.encode_s16((note * frames_per_note + frame) * 2, roundi(sample * envelope * 32767.0))
	var stream := AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = RATE
	stream.stereo = false
	stream.data = data
	stream.loop_mode = AudioStreamWAV.LOOP_FORWARD
	stream.loop_begin = 0
	stream.loop_end = frames
	return stream

func _make_cue(notes: Array, duration: float) -> AudioStreamWAV:
	var frames := roundi(RATE * duration)
	var data := PackedByteArray()
	data.resize(frames * notes.size() * 2)
	for note in notes.size():
		for frame in frames:
			var t := float(frame) / RATE
			var envelope := minf(1.0, minf(t / 0.008, (duration - t) / 0.018))
			var sample := sin(TAU * float(notes[note]) * t) * envelope * 0.11
			data.encode_s16((note * frames + frame) * 2, roundi(sample * 32767.0))
	var stream := AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = RATE
	stream.stereo = false
	stream.data = data
	return stream
