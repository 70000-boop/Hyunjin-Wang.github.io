extends Node2D

@export_range(int, 200) var num_of_grid: int = 20
@export var threshold: float = 10
@export var min_impulse: float = 50
@export var max_impulse: float = 100
@export var lifetime = 10
@export var display_triangle = false

const SHARD = preload("res://Shard.tscn")# <- your wanting image goes here

var square = []
var shard = []


func _ready() -> void:
	


# Called every frame. 'delta' is the elapsed time since the previous frame.
func _process(delta: float) -> void:
	pass
