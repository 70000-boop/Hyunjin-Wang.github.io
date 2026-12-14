extends CharacterBody2D

@export var speed = 400

func get_input():
	var tha_key = Input.get_vector("A", "D","W","S")
	velocity = tha_key* speed
	
func _physics_process(delta):
	get_input()
	move_and_slide()
	

	
