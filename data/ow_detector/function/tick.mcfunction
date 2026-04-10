scoreboard players add #ow_period ow_tick 1
execute if score #ow_period ow_tick matches 5.. run scoreboard players set #ow_period ow_tick 0
execute if score #ow_period ow_tick matches 0 run execute as @e[type=minecraft:fishing_bobber] at @s run function ow_detector:check_open_water
schedule function ow_detector:tick 1t
