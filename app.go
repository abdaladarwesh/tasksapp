package main

import (
	"context"
	"fmt"
	"strings"

	"github.com/jinzhu/gorm"
	_ "github.com/jinzhu/gorm/dialects/sqlite"
	"github.com/maja42/goval"
)

// App struct
type App struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

func preProcess(number string) string {
	newS := strings.ReplaceAll(number, "=", "")
	return strings.TrimSpace(newS)

}

func (a *App) Eval(number string) map[string]any {
	newNumber := preProcess(number)
	eval := goval.NewEvaluator()
	num, err := eval.Evaluate(newNumber, nil, nil)
	if err == nil {
		result := map[string]any{
			"value":  num,
			"status": true,
		}
		return result
	}
	result := map[string]any{
		"value":  0,
		"status": false,
	}
	fmt.Println(err.Error())
	return result
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

type Task struct {
	gorm.Model
	Task string
	Done bool `gorm:"not null;default:false"`
}

func (a *App) AddTask(task string) bool {
	db, err := gorm.Open("sqlite3", "test.db")
	if err != nil {
		fmt.Println(err.Error())
		return false
	}
	defer db.Close()

	db.AutoMigrate(&Task{})

	db.Create(&Task{
		Task: task,
		Done: false,
	})

	return true
}
