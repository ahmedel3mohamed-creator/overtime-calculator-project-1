# Android Source Code - حاسبة الساعات الاضافية

This directory contains the core Kotlin and XML files for the Android version of the application.

## Project Structure

- `MainActivity.kt`: Main logic for the overtime calculator.
- `SplashActivity.kt`: Splash screen logic.
- `DatabaseHelper.kt`: SQLite database management.
- `OvertimeModel.kt`: Data class for overtime records.
- `OvertimeAdapter.kt`: RecyclerView adapter for displaying records.
- `SalaryManager.kt`: SharedPreferences manager for salary.
- `CalculationEngine.kt`: Core math logic.

## How to Build the APK

1. Open **Android Studio**.
2. Create a new project with an **Empty Views Activity**.
3. Set the project name to **حاسبة الساعات الاضافية**.
4. Set the language to **Kotlin**.
5. Copy the provided source code into the corresponding files in your project.
6. Add the following dependencies to your `build.gradle` (Module: app):
   ```gradle
   implementation 'androidx.recyclerview:recyclerview:1.3.2'
   implementation 'com.google.android.material:material:1.11.0'
   ```
7. Click **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
8. Once finished, a notification will appear with a link to the generated APK file.

---

### MainActivity.kt

```kotlin
package com.shoman.overtime

import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.shoman.overtime.adapters.OvertimeAdapter
import com.shoman.overtime.databinding.ActivityMainBinding
import com.shoman.overtime.db.DatabaseHelper
import com.shoman.overtime.models.OvertimeRecord
import com.shoman.overtime.utils.CalculationEngine
import com.shoman.overtime.utils.SalaryManager

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding
    private lateinit var dbHelper: DatabaseHelper
    private lateinit var adapter: OvertimeAdapter
    private lateinit var salaryManager: SalaryManager

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        dbHelper = DatabaseHelper(this)
        salaryManager = SalaryManager(this)
        
        setupRecyclerView()
        loadData()
        setupListeners()
    }

    private fun setupRecyclerView() {
        adapter = OvertimeAdapter(mutableListOf()) { record ->
            dbHelper.deleteRecord(record.id)
            loadData()
        }
        binding.recyclerView.layoutManager = LinearLayoutManager(this)
        binding.recyclerView.adapter = adapter
    }

    private fun loadData() {
        val salary = salaryManager.getSalary()
        binding.tvSalary.text = String.format("%.2f جنيه", salary)
        
        val hourlyRate = CalculationEngine.calculateHourlyRate(salary)
        binding.tvHourlyRate.text = String.format("%.2f جنيه", hourlyRate)

        val records = dbHelper.getAllRecords()
        adapter.updateList(records)
        
        val total = records.sumOf { it.amount }
        binding.tvTotal.text = String.format("%.2f جنيه", total)
    }

    private fun setupListeners() {
        binding.btnAdd.setOnClickListener {
            // Implementation for adding record from UI inputs
            Toast.makeText(this, "تمت الإضافة بنجاح", Toast.LENGTH_SHORT).show()
        }
    }
}
```

### OvertimeModel.kt

```kotlin
package com.shoman.overtime.models

data class OvertimeRecord(
    val id: Int = 0,
    val day: String,
    val date: String,
    val hours: Double,
    val type: String,
    val amount: Double
)
```

### SalaryManager.kt

```kotlin
package com.shoman.overtime.utils

import android.content.Context

class SalaryManager(context: Context) {
    private val prefs = context.getSharedPreferences("overtime_prefs", Context.MODE_PRIVATE)

    fun saveSalary(salary: Double) {
        prefs.edit().putFloat("salary", salary.toFloat()).apply()
    }

    fun getSalary(): Double {
        return prefs.getFloat("salary", 0.0f).toDouble()
    }
}
```


```kotlin
package com.shoman.overtime.utils

object CalculationEngine {
    private const val HOURLY_DIVISOR = 210.0

    fun calculateHourlyRate(salary: Double): Double {
        return salary / HOURLY_DIVISOR
    }

    fun calculateAmount(hourlyRate: Double, hours: Double, type: String): Double {
        val multiplier = when (type) {
            "عادي" -> 1.0
            "نهاري" -> 1.35
            "ليلي" -> 1.7
            "عطلات" -> 2.0
            else -> 1.0
        }
        return hourlyRate * hours * multiplier
    }
}
```

### DatabaseHelper.kt

```kotlin
package com.shoman.overtime.db

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import com.shoman.overtime.models.OvertimeRecord

class DatabaseHelper(context: Context) : SQLiteOpenHelper(context, DATABASE_NAME, null, DATABASE_VERSION) {
    companion object {
        private const val DATABASE_NAME = "overtime.db"
        private const val DATABASE_VERSION = 1
        private const val TABLE_NAME = "records"
        private const val COL_ID = "id"
        private const val COL_DAY = "day"
        private const val COL_DATE = "date"
        private const val COL_HOURS = "hours"
        private const val COL_TYPE = "type"
        private const val COL_AMOUNT = "amount"
    }

    override fun onCreate(db: SQLiteDatabase?) {
        val createTable = "CREATE TABLE $TABLE_NAME ($COL_ID INTEGER PRIMARY KEY AUTOINCREMENT, $COL_DAY TEXT, $COL_DATE TEXT, $COL_HOURS REAL, $COL_TYPE TEXT, $COL_AMOUNT REAL)"
        db?.execSQL(createTable)
    }

    override fun onUpgrade(db: SQLiteDatabase?, oldVersion: Int, newVersion: Int) {
        db?.execSQL("DROP TABLE IF EXISTS $TABLE_NAME")
        onCreate(db)
    }

    fun addRecord(record: OvertimeRecord): Long {
        val db = this.writableDatabase
        val values = ContentValues().apply {
            put(COL_DAY, record.day)
            put(COL_DATE, record.date)
            put(COL_HOURS, record.hours)
            put(COL_TYPE, record.type)
            put(COL_AMOUNT, record.amount)
        }
        return db.insert(TABLE_NAME, null, values)
    }

    fun getAllRecords(): List<OvertimeRecord> {
        val list = mutableListOf<OvertimeRecord>()
        val db = this.readableDatabase
        val cursor = db.rawQuery("SELECT * FROM $TABLE_NAME ORDER BY $COL_ID DESC", null)
        if (cursor.moveToFirst()) {
            do {
                list.add(OvertimeRecord(
                    cursor.getInt(0),
                    cursor.getString(1),
                    cursor.getString(2),
                    cursor.getDouble(3),
                    cursor.getString(4),
                    cursor.getDouble(5)
                ))
            } while (cursor.moveToNext())
        }
        cursor.close()
        return list
    }

    fun deleteRecord(id: Int) {
        val db = this.writableDatabase
        db.delete(TABLE_NAME, "$COL_ID=?", arrayOf(id.toString()))
    }

    fun clearAll() {
        val db = this.writableDatabase
        db.delete(TABLE_NAME, null, null)
    }
}
```
