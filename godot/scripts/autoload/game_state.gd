extends Node

const RunStateData = preload("res://scripts/state/run_state.gd")

var current_run: RunState

func _ready() -> void:
	start_new_run(false)

func start_new_run(record_statistics: bool = true) -> void:
	current_run = RunStateData.new()
	current_run.run_id = _make_run_id()
	current_run.depth = 1
	current_run.player_data = {"class_id": "", "hp": 0, "max_hp": 0, "statuses": {}}
	if record_statistics:
		SaveService.record_run_started()

func finish_run(won: bool) -> void:
	if current_run == null or current_run.is_finished:
		return
	current_run.is_finished = true
	SaveService.record_run_finished(won, current_run.depth)
	# RunState is intentionally discarded on the next start_new_run().
	# Only profile data (Codex, statistics, unlocks, settings) persists.

func _make_run_id() -> String:
	return "%d-%d" % [Time.get_unix_time_from_system(), randi()]
