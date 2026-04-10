scoreboard objectives add ow_tick dummy
scoreboard players set #ow_period ow_tick 0
tellraw @a [{"text":"[Open Water Detector] ","color":"green"},{"text":"Loaded!","color":"white"}]
schedule clear ow_detector:tick
schedule function ow_detector:tick 1t
