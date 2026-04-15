
#include <iostream>
#include <vector>
using namespace std;

int sumOfArray(const vector<int>& arr) {
    int total = 0;
    for (int num : arr) {
        total += num;
    }
    return total;
}

int main() {
    vector<int> numbers = {3, 5, 7, 2, 8};
    cout << "The sum of the array elements is: " << sumOfArray(numbers) << endl;
    return 0;
}